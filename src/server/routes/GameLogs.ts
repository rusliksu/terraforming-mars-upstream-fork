import {LogMessage} from '../../common/logs/LogMessage';
import {LogMessageType} from '../../common/logs/LogMessageType';
import {ParticipantId} from '../../common/Types';
import {IGame} from '../IGame';
import {Phase} from '../../common/Phase';
import {Log} from '../../common/logs/Log';
import {LogMessageData} from '../../common/logs/LogMessageData';
import {LogMessageDataType} from '../../common/logs/LogMessageDataType';
import {Color} from '@/common/Color';

export class GameLogs {
  /** Combines the public price with the buyer's private card names for display. */
  private purchaseForBuyer(summary: LogMessage, selection: LogMessage, color: Color): LogMessage | undefined {
    if (summary.playerId !== undefined || summary.message !== '${0} ${1} ${2} card(s) for ${3}:r:mc:' ||
      selection.message !== 'You bought ${0}') {
      return undefined;
    }
    const [buyer, action, count, price] = summary.data;
    const [cards] = selection.data;
    if (buyer?.type !== LogMessageDataType.PLAYER || buyer.value !== color || action?.value !== 'bought' ||
      cards?.type !== LogMessageDataType.CARDS || cards.value.length !== Number(count?.value) || price?.type !== LogMessageDataType.RAW_STRING) {
      return undefined;
    }
    const cost: LogMessageData = {type: LogMessageDataType.MARKDOWN, value: price.value + ':r:mc:'};
    return {...selection, message: '${0} bought ${1} for ${2}', data: [buyer, cards, cost]};
  }

  private getLogsForGeneration(messages: Array<LogMessage>, generation: number): Array<LogMessage> {
    let foundStart = generation === 1;
    const newMessages = [];
    for (const message of messages) {
      if (message.type === LogMessageType.NEW_GENERATION) {
        const value = Number(message.data[0]?.value);
        if (value === generation) {
          foundStart = true;
        } else if (value === generation + 1) {
          break;
        }
      }
      if (foundStart === true) {
        newMessages.push(message);
      }
    }
    return newMessages;
  }

  public getLogsForGameView(playerId: ParticipantId, game: IGame, generation: number | undefined): Array<LogMessage> {
    const messagesForPlayer = (message: LogMessage) => {
      try {
        if (message === undefined || message === null) {
          return false;
        }
        return message.playerId === undefined || message.playerId === playerId;
      } catch (e) {
        console.error('Error checking message for player', e);
        return false;
      }
    };

    // Default view keeps the payload small. An explicit generation request should
    // always return the full generation, including the current one.
    const source = generation === undefined ? game.gameLog : this.getLogsForGeneration(game.gameLog, generation);
    const reader = game.players.find((player) => player.id === playerId);
    const max = generation === undefined ? 50 : source.length;
    const visible: Array<LogMessage> = [];
    for (let index = source.length - 1; index >= 0 && visible.length < max; index--) {
      const message = source[index];
      if (!messagesForPlayer(message)) {
        continue;
      }
      const previous = source[index - 1];
      if (reader !== undefined && message.playerId === reader.id && index > 0 && messagesForPlayer(previous)) {
        const purchase = this.purchaseForBuyer(previous, message, reader.color);
        if (purchase !== undefined) {
          visible.push(purchase);
          index--;
          continue;
        }
      }
      visible.push(message);
    }
    return visible.reverse();
  }

  public getLogsForGameEnd(game: IGame): Array<string> {
    if (game.phase !== Phase.END) {
      throw new Error('Game is not over');
    }

    return game.gameLog.map((message) => Log.applyData(message, (datum: LogMessageData) => {
      if (datum.type === undefined || datum.value === undefined) {
        return '';
      }

      switch (datum.type) {
      case LogMessageDataType.PLAYER:
        for (const player of game.players) {
          if (datum.value === player.color) {
            return player.name;
          }
        }
        // Fall-back, show the player color.
        return datum.value;

      case LogMessageDataType.RESOURCE:
      case LogMessageDataType.PRODUCTION:
      case LogMessageDataType.CARD_RESOURCE:
        return Log.shortcode(datum) ?? datum.value.toString();

      case LogMessageDataType.CARD:
      case LogMessageDataType.GLOBAL_EVENT:
      case LogMessageDataType.TILE_TYPE:
      case LogMessageDataType.COLONY:
      default:
        return datum.value.toString();
      }
    }));
  }
}
