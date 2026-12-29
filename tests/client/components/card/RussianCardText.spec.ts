import {mount} from '@vue/test-utils';
import {expect} from 'chai';
import {useFakeLocalStorage} from '../FakeLocalStorage';
import {globalConfig} from '../getLocalVue';
import {translateAssembledText, translateAssembledTitle} from '@/client/cards/AssembledCardText';
import Card from '@/client/components/card/Card.vue';
import GlobalEvent from '@/client/components/turmoil/GlobalEvent.vue';
import {setTranslationsForTest, translateTextWithParams} from '@/client/directives/i18n';
import {PreferencesManager} from '@/client/utils/PreferencesManager';
import {CardName} from '@/common/cards/CardName';
import {GlobalEventName} from '@/common/turmoil/globalEvents/GlobalEventName';
import names from '@/locales/ru/assembler_names.json';
import rules from '@/locales/ru/assembler_text.json';
import help from '@/locales/ru/card_help.json';
import pathfinders from '@/locales/ru/pathfinder_cards.json';
import pathfinderCorps from '@/locales/ru/pathfinder_corporations.json';
import promo from '@/locales/ru/promo.json';
import events from '@/locales/ru/turmoil_events.json';
import labels from '@/locales/ru/UI_cards.json';
import ui from '@/locales/ru/ui.json';

describe('Russian card text', () => {
  useFakeLocalStorage();

  beforeEach(() => {
    PreferencesManager.resetForTest();
    PreferencesManager.INSTANCE.set('lang', 'ru');
    setTranslationsForTest({...ui, ...labels, ...events, ...pathfinders, ...pathfinderCorps, ...promo, ...help, ...names, ...rules});
  });

  afterEach(() => {
    setTranslationsForTest(undefined);
    PreferencesManager.resetForTest();
  });

  it('localizes a card title and its help panel', async () => {
    const wrapper = mount(Card, {...globalConfig, props: {card: {name: CardName.RED_CITY}}});
    try {
      expect(wrapper.get('.card-title .card-title').text()).eq('Красный город');
      await wrapper.get('.card-help-icon').trigger('click');
      expect(document.querySelector('.popup-header h2')?.textContent).eq('Красный город');
      expect(document.querySelector('.card-help-text')?.textContent).contains('ограничения «Красного города»');
    } finally {
      wrapper.unmount();
    }
  });

  it('translates the whole corporation name without translating fragments of a wordmark', () => {
    const wrapper = mount(Card, {...globalConfig, props: {card: {name: CardName.PHARMACY_UNION}}});
    try {
      const logo = wrapper.get('.card-corporation-logo');
      expect(logo.attributes('aria-label')).eq('Фармацевтический союз');
      expect(logo.attributes('title')).eq('Фармацевтический союз');
      expect(logo.text()).eq('PharmacyUnion');
    } finally {
      wrapper.unmount();
    }
  });

  it('translates both parts of a copied title', () => {
    expect(translateTextWithParams('${0} Copy', ['Red City'])).eq('Копия «Красный город»');
  });

  it('agrees generated adjectives with nouns and keeps unrecognized names intact', () => {
    expect(translateAssembledTitle('Cooled Reactor')).eq('Охлаждённый реактор');
    expect(translateAssembledTitle('Warm Greenhouse of the Sun')).eq('Тёплая теплица Солнца');
    expect(translateAssembledTitle('Warm Habitat')).eq('Тёплое поселение');
    expect(translateAssembledTitle('Warm Unlisted Device')).eq('Warm Unlisted Device');
  });

  it('translates compound production changes and the generated price breakdown', () => {
    const text = 'Decrease your heat production 1 step and increase your steel production 2 steps. Gain 5 M€.';
    expect(translateAssembledText(text)).eq('Снизьте производство тепла на 1. Повысьте производство стали на 2. Получите 5 M€.');
    expect(translateAssembledText('Tags: power, earth (event)')).eq('Метки: энергия, Земля (событие)');
    expect(translateAssembledText('Action: Gain 2 M€.')).eq('Действие: Получите 2 M€.');
    PreferencesManager.INSTANCE.set('lang', 'en');
    expect(translateAssembledText(text)).eq(text);
    expect(translateAssembledTitle('Warm Habitat')).eq('Warm Habitat');
  });

  it('translates a global event including the threshold inside the icon row', () => {
    const wrapper = mount(GlobalEvent, {
      ...globalConfig,
      props: {globalEventName: GlobalEventName.FAIR_TRADE_COMPLAINT, type: 'current'},
    });
    try {
      expect(wrapper.get('.global-event-title').text()).eq('Жалоба на нечестную торговлю');
      expect(wrapper.get('.card-over').text()).eq('сверх 6');
      expect(wrapper.get('.card-description').text()).contains('на руке больше 6 карт');
    } finally {
      wrapper.unmount();
    }
  });
});
