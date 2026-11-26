import React, { useState } from 'react';
import { Flame, Hammer, Sprout, Store } from 'lucide-react';
import {
  CRAFT_RECIPES,
  MARKET_LISTINGS,
  type CraftRecipe,
  type MarketListing,
} from '../../data/gameContentData';
import type { LaneTimerState, PlayerCharacter } from '../../game/cultivationEngine';
import { DaoButton, QiProgressBar } from '../DaoPrimitives';

interface PlayerCraftViewProps {
  character: PlayerCharacter;
  craftLane: LaneTimerState;
  onQueueCraft: (recipe: CraftRecipe) => void;
  onHarvestGarden: () => void;
  onBuyMarketItem: (listing: MarketListing) => void;
}

export function PlayerCraftView({
  character,
  craftLane,
  onQueueCraft,
  onHarvestGarden,
  onBuyMarketItem,
}: PlayerCraftViewProps) {
  const [filterProf, setFilterProf] = useState<'All' | CraftRecipe['profession']>('All');

  const masteryFor = (prof: CraftRecipe['profession']) => {
    switch (prof) {
      case 'Alchemy':
        return character.craftMastery.alchemy;
      case 'Forging':
        return character.craftMastery.forging;
      case 'Formation':
        return character.craftMastery.formation;
      case 'Talisman':
        return character.craftMastery.talisman;
    }
  };

  const filteredRecipes =
    filterProf === 'All'
      ? CRAFT_RECIPES
      : CRAFT_RECIPES.filter((r) => r.profession === filterProf);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl font-semibold text-[var(--dao-text-primary)]">
              Alchemy & Craft
            </h1>
            <p className="text-sm text-[var(--dao-text-secondary)]">
              Brew pills, awaken blades, tend your spirit herbs, or trade at the Pavilion. Crafting costs zero lifespan.
            </p>
          </div>
          <span className="font-data text-sm text-[var(--dao-accent-secondary)]">
            {character.spiritStones} Spirit Stones
          </span>
        </div>

        <div className="max-w-lg">
          <QiProgressBar
            label="Pill Toxicity"
            value={character.pillToxicity}
            max={100}
            tone={character.pillToxicity > 40 ? 'danger' : 'warning'}
            statusText={
              character.pillToxicity > 0
                ? `-${Math.round(character.pillToxicity * 0.35)}% Breakthrough`
                : 'Clear'
            }
          />
        </div>
      </header>

      <div className="dao-hairline-divider" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-semibold text-[var(--dao-text-primary)]">
              Recipes
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {(['All', 'Alchemy', 'Forging', 'Formation', 'Talisman'] as const).map((prof) => (
                <DaoButton
                  key={prof}
                  size="sm"
                  selected={filterProf === prof}
                  onClick={() => setFilterProf(prof)}
                >
                  {prof}
                </DaoButton>
              ))}
            </div>
          </div>

          <div className="divide-y divide-[var(--dao-border)]">
            {filteredRecipes.map((recipe) => {
              const unlocked = masteryFor(recipe.profession) >= recipe.masteryReq;
              const affordable = character.spiritStones >= recipe.stoneCost;
              const canQueue = unlocked && affordable && !craftLane.active;

              return (
                <div
                  key={recipe.id}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-medium text-[var(--dao-text-primary)]">
                        {recipe.name}
                      </span>
                      <span className="text-xs text-[var(--dao-text-muted)]">
                        {recipe.profession} · {recipe.durationSeconds}s
                      </span>
                    </div>
                    <p className="text-xs text-[var(--dao-text-secondary)]">{recipe.effect}</p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-data text-xs text-[var(--dao-accent-secondary)]">
                      {recipe.stoneCost} Stones
                    </span>
                    <DaoButton
                      size="sm"
                      variant={!unlocked ? 'locked' : canQueue ? 'primary' : 'secondary'}
                      disabled={!canQueue}
                      onClick={() => onQueueCraft(recipe)}
                    >
                      {recipe.profession === 'Alchemy' ? (
                        <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Hammer className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {!unlocked
                        ? `Mastery ${recipe.masteryReq}`
                        : craftLane.active
                          ? 'Busy'
                          : !affordable
                            ? 'Need Stones'
                            : 'Craft'}
                    </DaoButton>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <aside className="lg:col-span-4 space-y-6 lg:border-l lg:border-[var(--dao-border)] lg:pl-7">
          <div className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-[var(--dao-text-primary)]">
              Cave Herb Garden
            </h2>
            <p className="text-xs text-[var(--dao-text-secondary)] leading-relaxed">
              {character.herbPlotsReady} of 3 herb plots are mature and ready to harvest for Spirit Stones.
            </p>
            <DaoButton
              size="sm"
              variant="primary"
              className="w-full"
              disabled={character.herbPlotsReady === 0}
              onClick={onHarvestGarden}
            >
              <Sprout className="w-3.5 h-3.5" aria-hidden="true" />
              {character.herbPlotsReady > 0
                ? `Harvest (+${character.herbPlotsReady * 18} Stones)`
                : 'Regrowing'}
            </DaoButton>
          </div>

          <div className="dao-dotted-divider pt-5 space-y-3">
            <h2 className="font-display text-xl font-semibold text-[var(--dao-text-primary)]">
              Pavilion Market
            </h2>
            <div className="space-y-3">
              {MARKET_LISTINGS.map((listing) => (
                <div key={listing.id} className="space-y-1.5 pb-3 border-b border-[var(--dao-border)]/50 last:border-b-0">
                  <div className="flex justify-between gap-2 text-xs">
                    <span className="font-medium text-[var(--dao-text-primary)]">
                      {listing.itemName}
                    </span>
                    <span className="font-data text-[var(--dao-accent-secondary)] shrink-0">
                      {listing.priceStones} Stones
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--dao-text-muted)]">{listing.note}</p>
                  <DaoButton
                    size="sm"
                    variant="secondary"
                    disabled={character.spiritStones < listing.priceStones}
                    onClick={() => onBuyMarketItem(listing)}
                  >
                    <Store className="w-3 h-3" aria-hidden="true" />
                    Buy
                  </DaoButton>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
