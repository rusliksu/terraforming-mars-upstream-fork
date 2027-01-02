import {shallowMount} from '@vue/test-utils';
import {expect} from 'chai';
import {vi} from 'vitest';
import {PreferencesManager} from '@/client/utils/PreferencesManager';
import {globalConfig} from './getLocalVue';
import PlayerHome from '@/client/components/PlayerHome.vue';
import CardSortButtons from '@/client/components/CardSortButtons.vue';
import SortableCards from '@/client/components/SortableCards.vue';
import {fakePlayerViewModel, fakePublicPlayerModel} from './testHelpers';
import {useFakeLocalStorage} from './FakeLocalStorage';
import {CardName} from '@/common/cards/CardName';
import raw_settings from '@/genfiles/settings.json';

describe('PlayerHome', () => {
  useFakeLocalStorage();

  function mountPlayerHome() {
    return shallowMount(PlayerHome, {
      ...globalConfig,
      parentComponent: {
        methods: {
          getVisibilityState: () => true,
          setVisibilityState: () => {},
        },
      },
      props: {
        playerView: fakePlayerViewModel(),
        settings: raw_settings,
      },
    });
  }

  it('mounts without errors', () => {
    const wrapper = mountPlayerHome();
    expect(wrapper.exists()).to.be.true;
    wrapper.unmount();
  });

  it('pauses card magnification until the page stops scrolling', () => {
    const wrapper = mountPlayerHome();
    const home = wrapper.element;
    vi.useFakeTimers();
    try {
      window.dispatchEvent(new Event('scroll'));
      vi.advanceTimersByTime(80);
      window.dispatchEvent(new Event('scroll'));
      vi.advanceTimersByTime(80);
      expect(home.hasAttribute('data-page-scrolling')).is.true;
      vi.advanceTimersByTime(100);
      expect(home.hasAttribute('data-page-scrolling')).is.false;
      PreferencesManager.INSTANCE.set('magnify_cards', false);
      window.dispatchEvent(new Event('scroll'));
      expect(home.hasAttribute('data-page-scrolling')).is.false;
    } finally {
      PreferencesManager.INSTANCE.set('magnify_cards', true);
      wrapper.unmount();
      vi.useRealTimers();
    }
    window.dispatchEvent(new Event('scroll'));
    expect(home.hasAttribute('data-page-scrolling')).is.false;
  });

  it('sort buttons sort the hand', async () => {
    // The hand only renders once the player has a tableau.
    const thisPlayer = fakePublicPlayerModel({tableau: [{name: CardName.ECOLINE}]});
    const playerView = fakePlayerViewModel({thisPlayer, players: [thisPlayer], cardsInHand: [{name: CardName.ANTS}]});
    const wrapper = shallowMount(PlayerHome, {
      ...globalConfig,
      parentComponent: {
        methods: {
          getVisibilityState: () => true,
          setVisibilityState: () => {},
        },
      },
      props: {
        playerView,
        settings: raw_settings,
      },
    });

    wrapper.findComponent(CardSortButtons).vm.$emit('update:sortOrder', {key: 'vp', reversed: false});
    await wrapper.vm.$nextTick();

    expect(wrapper.findComponent(SortableCards).props('sortOrder')).to.deep.eq({key: 'vp', reversed: false});
  });
});
