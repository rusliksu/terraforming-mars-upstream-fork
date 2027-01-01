import {mount} from '@vue/test-utils';
import {expect} from 'chai';
import {getCardOrThrow, getCards} from '@/client/cards/ClientCardManifest';
import {fanCardCaptions} from '@/client/cards/FanCardCaptions';
import {compactFanCard} from '@/client/cards/FanCardText';
import Card from '@/client/components/card/Card.vue';
import {setTranslationsForTest} from '@/client/directives/i18n';
import {PreferencesManager} from '@/client/utils/PreferencesManager';
import {CardMetadata} from '@/common/cards/CardMetadata';
import {CardName} from '@/common/cards/CardName';
import {GameModule} from '@/common/cards/GameModule';
import {
  isICardRenderCorpBoxAction, isICardRenderCorpBoxEffect, isICardRenderCorpBoxEffectAction,
  isICardRenderEffect, isICardRenderItem, isICardRenderRoot, ItemType,
} from '@/common/cards/render/Types';
import captionsRu from '@/locales/ru/fan_card_captions.json';
import help from '@/locales/ru/help.json';
import {useFakeLocalStorage} from '../FakeLocalStorage';
import {globalConfig} from '../getLocalVue';

// Only inspect printed text. The popup must not satisfy the card face assertions.
function printedText(metadata: CardMetadata): string {
  const {description, renderData} = metadata;
  const text = [typeof description === 'string' ? description : description?.text];
  function collect(item: ItemType) {
    if (typeof item === 'string') {
      text.push(item);
    } else if (isICardRenderItem(item)) {
      text.push(item.text);
    } else if (isICardRenderRoot(item) || isICardRenderEffect(item) || isICardRenderCorpBoxAction(item) ||
      isICardRenderCorpBoxEffect(item) || isICardRenderCorpBoxEffectAction(item)) {
      item.rows.forEach((row) => row.forEach(collect));
    }
  }
  if (renderData) {
    collect(renderData);
  }
  return text.filter(Boolean).join(' ');
}

describe('Fan card captions', () => {
  useFakeLocalStorage();

  beforeEach(() => {
    PreferencesManager.resetForTest();
  });

  afterEach(() => {
    setTranslationsForTest(undefined);
    PreferencesManager.resetForTest();
  });

  it('leaves official cards, promos, Extras, Pathfinders intact', () => {
    const excluded: ReadonlyArray<GameModule> = [
      'base', 'corpera', 'prelude', 'prelude2', 'venus', 'colonies', 'turmoil', 'promo', 'extras', 'pathfinders',
    ];
    const changed = getCards((card) => excluded.includes(card.module) && compactFanCard(card) !== undefined);
    expect(changed.map((card) => card.name)).deep.eq([]);
    const order = getCardOrThrow(CardName.EXECUTIVE_ORDER);
    expect(compactFanCard({...order, module: 'pathfinders'})).is.undefined;
  });

  it('keeps the explanations, scoring text and badge on every compact card', () => {
    for (const [module, captions] of Object.entries(fanCardCaptions)) {
      for (const name of Object.keys(captions) as Array<CardName>) {
        const card = getCardOrThrow(name);
        expect(card.module, name).eq(module);
        const face = compactFanCard(card);
        if (!face) {
          throw new Error(`Missing compact face for ${name}`);
        }
        expect(face.helpText?.trim(), name).to.be.a('string').and.not.empty;
        expect(face.victoryPoints, name).deep.eq(card.metadata.victoryPoints);
        const original = printedText(card.metadata);
        const printed = printedText(face);
        expect(printed, name).to.match(/[a-z]{2,}.*[a-z]{2,}/i);
        for (const kind of [/\bAction:/i, /\bEffect:/i, /\bVPs?\b/i]) {
          if (kind.test(original)) {
            expect(printed, name).to.match(kind);
          }
        }
      }
    }
  });

  it('shows a Russian caption, then reveals the full rules without selecting the card', async () => {
    PreferencesManager.INSTANCE.set('lang', 'ru');
    const card = getCardOrThrow(CardName.EXECUTIVE_ORDER);
    const full = card.metadata.description as string;
    const caption = 'Draw 4 global events. Make 1 current and discard the rest. Place 2 delegates in any party and gain 10 M€.';
    setTranslationsForTest({...captionsRu, ...help, [full]: 'Полные правила указа'});
    const wrapper = mount(Card, {...globalConfig, attachTo: document.body, props: {card: {name: card.name}}});
    try {
      expect(wrapper.get('.card-content').text()).contains(captionsRu[caption]);
      const open = wrapper.get('button.card-rules-button');
      await open.trigger('click');
      expect(document.querySelector('[role="dialog"] .card-help-text')?.textContent).contains('Полные правила указа');
      expect(wrapper.emitted('click')).to.be.undefined;
      (document.querySelector('[role="dialog"] .close-button') as HTMLButtonElement).click();
      await wrapper.vm.$nextTick();
      expect(document.activeElement).eq(open.element);
      expect(getCardOrThrow(card.name).metadata.description).eq(full);
    } finally {
      wrapper.unmount();
    }
  });

  it('keeps the original card in other languages', () => {
    PreferencesManager.INSTANCE.set('lang', 'untranslated');
    const card = getCardOrThrow(CardName.EXECUTIVE_ORDER);
    const wrapper = mount(Card, {...globalConfig, props: {card: {name: card.name}}});
    expect(wrapper.get('.card-content').text()).contains(card.metadata.description as string);
    expect(wrapper.find('button.card-rules-button').exists()).is.false;
    wrapper.unmount();
  });
});
