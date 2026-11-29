import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { CARDS } from './data/cards';
import { getStarterBoxChoicesForCharacter, rollEventChoicesForRound } from './data/events';
import { getRoundConfig, MAX_BENCH_SLOTS, MAX_BOARD_SLOTS, MAX_HEARTS, MAX_ROUNDS } from './data/rounds';
import { resolveCombat } from './engine/combat';
import {
  canMergeCards,
  createCardInstance,
  executeMergeCards,
  previewSellCard,
  rollMomentumChargeCards,
} from './engine/merge';
import { rollShopSlots, rollStarterBoxCards } from './engine/shop';
import { sound } from './engine/sound';
import type {
  AllCharacterRecords,
  ArchetypeFaction,
  BattleResult,
  CardInstance,
  CharacterId,
  GameEventDef,
  GamePhase,
  Rarity,
  RunRecord,
  ShopSlot,
} from './types/game';
import { BattleView } from './components/BattleView';
import { CodexModal } from './components/CodexModal';
import { EventModal, StarterGrantModal } from './components/EventModal';
import { PhaseBanner } from './components/PhaseBanner';
import { type CardLoc, type MergeFlashInfo, PrepView } from './components/PrepView';
import { FinalResultModal, RoundResultModal } from './components/ResultModal';
import { ShopView } from './components/ShopView';
import { StartScreen } from './components/StartScreen';
import { TopHud } from './components/TopHud';

const RECORDS_STORAGE_KEY_V2 = 'zzz_spooky_funhouse_records_v2';
const LEGACY_RECORD_KEY_V1 = 'zzz_spooky_funhouse_record_v1';

const RARITY_RANK: Record<Rarity, number> = {
  legendary: 4,
  epic: 3,
  rare: 2,
  common: 1,
};

function loadAllRecords(): AllCharacterRecords {
  const empty: AllCharacterRecords = {
    yuzuha: null,
    belle: null,
    phoenix: null,
  };
  try {
    const rawV2 = localStorage.getItem(RECORDS_STORAGE_KEY_V2);
    if (rawV2) {
      const parsed = JSON.parse(rawV2) as Partial<AllCharacterRecords>;
      return {
        yuzuha: parsed.yuzuha ?? null,
        belle: parsed.belle ?? null,
        phoenix: parsed.phoenix ?? null,
      };
    }
    const rawV1 = localStorage.getItem(LEGACY_RECORD_KEY_V1);
    if (rawV1) {
      const v1 = JSON.parse(rawV1) as RunRecord;
      return { ...empty, phoenix: v1 };
    }
  } catch {
    // Ignore storage read issues
  }
  return empty;
}

function saveAllRecords(records: AllCharacterRecords) {
  try {
    localStorage.setItem(RECORDS_STORAGE_KEY_V2, JSON.stringify(records));
  } catch {
    // Ignore storage quota issues
  }
}

interface ToastItem {
  id: number;
  text: string;
}

export const App: React.FC = () => {
  const [records, setRecords] = useState<AllCharacterRecords>(() => loadAllRecords());
  const [selectedCharacter, setSelectedCharacter] = useState<CharacterId>('yuzuha');
  const [activeArchetype, setActiveArchetype] = useState<ArchetypeFaction | null>(null);
  const [starterBoxName, setStarterBoxName] = useState<string>('初始礼盒');

  const [phase, setPhase] = useState<GamePhase>('start');
  const [round, setRound] = useState(1);
  const [hearts, setHearts] = useState(MAX_HEARTS);
  const [gold, setGold] = useState(0);
  const [charge, setCharge] = useState(0);
  const [permanentPower, setPermanentPower] = useState(0);
  const [preBattlePowerSnapshot, setPreBattlePowerSnapshot] = useState(0);

  const [bench, setBench] = useState<Array<CardInstance | null>>(() => Array(MAX_BENCH_SLOTS).fill(null));
  const [board, setBoard] = useState<Array<CardInstance | null>>(() => Array(MAX_BOARD_SLOTS).fill(null));
  const [benchPage, setBenchPage] = useState<0 | 1>(0);
  const [detailMode, setDetailMode] = useState(false);
  const [lastMerge, setLastMerge] = useState<MergeFlashInfo | null>(null);

  const [currentEvents, setCurrentEvents] = useState<GameEventDef[]>(() =>
    getStarterBoxChoicesForCharacter('yuzuha'),
  );
  const [starterGrant, setStarterGrant] = useState<CardInstance[]>([]);
  const [hasShopThisRound, setHasShopThisRound] = useState(false);
  const [shopSlots, setShopSlots] = useState<ShopSlot[]>([]);
  const [freeRefreshes, setFreeRefreshes] = useState(0);
  const [duplicatePurchasesLeft, setDuplicatePurchasesLeft] = useState(0);
  const [minRarityPerRefresh, setMinRarityPerRefresh] = useState<'epic' | 'legendary' | undefined>(undefined);

  const [battleResult, setBattleResult] = useState<BattleResult | null>(null);
  const [spawnOverflowCount, setSpawnOverflowCount] = useState(0);
  const [isNewRecord, setIsNewRecord] = useState(false);
  const [showCodex, setShowCodex] = useState(false);
  const codexTrigger = useRef<HTMLElement | null>(null);
  const openCodex = useCallback(() => {
    codexTrigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    sound.click();
    setShowCodex(true);
  }, []);

  useLayoutEffect(() => {
    if (!showCodex && codexTrigger.current) {
      if (codexTrigger.current.isConnected) codexTrigger.current.focus({ preventScroll: true });
      codexTrigger.current = null;
    }
  }, [showCodex]);
  const [muted, setMuted] = useState(false);
  const [bgmEnabled, setBgmEnabled] = useState(true);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const roundCfg = getRoundConfig(round);

  useEffect(() => {
    const mood = phase === 'battle' || phase === 'battle_banner' ? 'battle' : 'calm';
    sound.setBgmMood(mood);
  }, [phase]);

  useEffect(() => {
    const unlockAudio = () => {
      if (!sound.muted && sound.bgmEnabled) {
        sound.startBgm();
      }
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
    window.addEventListener('pointerdown', unlockAudio);
    window.addEventListener('keydown', unlockAudio);
    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
  }, []);

  const pushToast = useCallback((text: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-2), { id, text }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2400);
  }, []);

  const startNewRun = useCallback(() => {
    sound.click();
    sound.startBgm('calm');
    setRound(1);
    setHearts(MAX_HEARTS);
    setGold(0);
    setCharge(0);
    setPermanentPower(0);
    setPreBattlePowerSnapshot(0);
    setActiveArchetype(null);
    setBench(Array(MAX_BENCH_SLOTS).fill(null));
    setBoard(Array(MAX_BOARD_SLOTS).fill(null));
    setBenchPage(0);
    setDetailMode(false);
    setLastMerge(null);
    setHasShopThisRound(false);
    setShopSlots([]);
    setFreeRefreshes(0);
    setDuplicatePurchasesLeft(0);
    setMinRarityPerRefresh(undefined);
    setBattleResult(null);
    setSpawnOverflowCount(0);
    setIsNewRecord(false);
    setCurrentEvents(getStarterBoxChoicesForCharacter(selectedCharacter));
    setPhase('round_banner');
  }, [selectedCharacter]);

  const handleDismissPrepBanner = useCallback(() => {
    sound.click();
    if (round === 1) {
      setCurrentEvents(getStarterBoxChoicesForCharacter(selectedCharacter));
    } else {
      setCurrentEvents(rollEventChoicesForRound(round));
    }
    setPhase('event');
  }, [round, selectedCharacter]);

  const handleConfirmEvent = useCallback(
    (chosen: GameEventDef) => {
      sound.buy();
      if (chosen.kind === 'starter_box') {
        const faction = chosen.starterFaction ?? 'missile';
        const cards = rollStarterBoxCards(faction);
        setActiveArchetype(faction);
        setStarterBoxName(chosen.name);
        setStarterGrant(cards);
        setBench((prev) => {
          const next = [...prev];
          cards.forEach((c, idx) => {
            next[idx] = c;
          });
          return next;
        });
        setHasShopThisRound(false);
        setPhase('starter_grant');
        return;
      }

      if (chosen.bonusGold) {
        setGold((g) => g + chosen.bonusGold!);
        pushToast(`事件奖励：获得 ${chosen.bonusGold} 枚金币！`);
      }
      setFreeRefreshes(chosen.freeRefreshes ?? 0);
      setDuplicatePurchasesLeft(chosen.duplicatePurchasesCount ?? 0);
      setMinRarityPerRefresh(chosen.minRarityPerRefresh);
      setHasShopThisRound(true);
      setShopSlots(
        rollShopSlots({
          round,
          characterId: selectedCharacter,
          boostedFaction: activeArchetype,
          minRarityPerRefresh: chosen.minRarityPerRefresh,
        }),
      );
      setPhase('shop');
    },
    [activeArchetype, pushToast, round, selectedCharacter],
  );

  const handleBuyFromShop = useCallback(
    (slotIndex: number) => {
      const slot = shopSlots[slotIndex];
      if (!slot || slot.sold || !slot.cardId) return;
      if (gold < slot.price) return;
      const emptyBenchIdx = bench.findIndex((c) => c === null);
      if (emptyBenchIdx === -1) {
        pushToast('备战仓库已满（12/12），请先去备战区合成或出售卡牌！');
        return;
      }

      const nextBench = [...bench];
      nextBench[emptyBenchIdx] = createCardInstance(slot.cardId, 1);

      let duplicated = false;
      let dupOverflow = false;
      if (duplicatePurchasesLeft > 0) {
        setDuplicatePurchasesLeft((n) => Math.max(0, n - 1));
        const secondEmpty = nextBench.findIndex((c) => c === null);
        if (secondEmpty !== -1) {
          nextBench[secondEmpty] = createCardInstance(slot.cardId, 1);
          duplicated = true;
        } else {
          dupOverflow = true;
        }
      }

      sound.buy();
      setGold((g) => g - slot.price);
      setBench(nextBench);
      setShopSlots((prev) => prev.map((s) => (s.slotIndex === slotIndex ? { ...s, sold: true } : s)));

      const cardName = CARDS[slot.cardId].name;
      if (duplicated) {
        pushToast(`购入 1★「${cardName}」×2（三购复制触发！）`);
      } else if (dupOverflow) {
        pushToast(`购入 1★「${cardName}」（仓库已满，额外复制卡未能入库）`);
      } else {
        pushToast(`购入 1★「${cardName}」`);
      }
    },
    [bench, duplicatePurchasesLeft, gold, pushToast, shopSlots],
  );

  const handleRefreshShop = useCallback(() => {
    if (freeRefreshes > 0) {
      setFreeRefreshes((n) => n - 1);
    } else if (gold >= 1) {
      setGold((g) => g - 1);
    } else {
      return;
    }
    sound.refresh();
    setShopSlots(
      rollShopSlots({
        round,
        characterId: selectedCharacter,
        boostedFaction: activeArchetype,
        minRarityPerRefresh,
      }),
    );
  }, [activeArchetype, freeRefreshes, gold, minRarityPerRefresh, round, selectedCharacter]);

  const handleMoveOrMerge = useCallback(
    (from: CardLoc, to: CardLoc) => {
      if (from.zone === to.zone && from.index === to.index) return;

      const getAt = (loc: CardLoc) => (loc.zone === 'bench' ? bench[loc.index] : board[loc.index]);
      const source = getAt(from);
      const target = getAt(to);
      if (!source) return;

      const nextBench = [...bench];
      const nextBoard = [...board];
      const setAt = (loc: CardLoc, val: CardInstance | null) => {
        if (loc.zone === 'bench') nextBench[loc.index] = val;
        else nextBoard[loc.index] = val;
      };

      if (target && canMergeCards(source, target)) {
        const outcome = executeMergeCards(source, target);
        if (outcome) {
          setAt(from, null);
          setAt(to, outcome.upgradedCard);

          let overflow = 0;
          if (outcome.spawnedCards.length > 0) {
            for (const sp of outcome.spawnedCards) {
              const emptyIdx = nextBench.findIndex((s) => s === null);
              if (emptyIdx === -1) overflow++;
              else nextBench[emptyIdx] = createCardInstance(sp.cardId, sp.star);
            }
          }

          setBench(nextBench);
          setBoard(nextBoard);
          sound.merge(outcome.upgradedCard.star);
          const flashKey = Date.now() + Math.random();
          setLastMerge({ loc: to, star: outcome.upgradedCard.star, key: flashKey });
          window.setTimeout(() => {
            setLastMerge((cur) => (cur?.key === flashKey ? null : cur));
          }, 950);
          if (outcome.bonusGold > 0) {
            setGold((g) => g + outcome.bonusGold);
          }
          pushToast(`${outcome.message}${overflow > 0 ? `（仓库满舍弃${overflow}张衍生卡）` : ''}`);
          return;
        }
      }

      setAt(to, source);
      setAt(from, target);
      setBench(nextBench);
      setBoard(nextBoard);
      sound.cardPlace();
    },
    [bench, board, pushToast],
  );

  const handleQuickDeploy = useCallback(
    (benchIndex: number) => {
      const card = bench[benchIndex];
      if (!card) return;

      for (let i = 0; i < roundCfg.unlockedSlots; i++) {
        const existing = board[i];
        if (existing && canMergeCards(card, existing)) {
          handleMoveOrMerge({ zone: 'bench', index: benchIndex }, { zone: 'board', index: i });
          return;
        }
      }

      for (let i = 0; i < roundCfg.unlockedSlots; i++) {
        if (!board[i]) {
          handleMoveOrMerge({ zone: 'bench', index: benchIndex }, { zone: 'board', index: i });
          return;
        }
      }

      pushToast('当前出战槽位已满，可拖拽交换或合成升星');
    },
    [bench, board, handleMoveOrMerge, pushToast, roundCfg.unlockedSlots],
  );

  const handleSellCard = useCallback(
    (loc: CardLoc) => {
      const card = loc.zone === 'bench' ? bench[loc.index] : board[loc.index];
      if (!card) return;

      const preview = previewSellCard(card, charge);
      if (round === 1 && [...bench, ...board].filter(Boolean).length === 1 && !preview.spawnChargeCards) {
        pushToast('首回合没有商店，请保留最后一张卡牌用于出战。');
        return;
      }

      const nextBench = [...bench];
      const nextBoard = [...board];
      if (loc.zone === 'bench') nextBench[loc.index] = null;
      else nextBoard[loc.index] = null;

      if (preview.spawnChargeCards) {
        const spawned = rollMomentumChargeCards(preview.spawnChargeCards.count, preview.spawnChargeCards.star);
        let overflow = 0;
        for (const sc of spawned) {
          const emptyIdx = nextBench.findIndex((s) => s === null);
          if (emptyIdx === -1) overflow++;
          else nextBench[emptyIdx] = sc;
        }
        setBench(nextBench);
        setBoard(nextBoard);
        sound.sellCharge();
        const names = spawned.map((s) => `${s.star}★${CARDS[s.cardId].name}`).join('、');
        pushToast(`出售「蓄势技巧」获得：${names}${overflow > 0 ? `（仓库满舍弃${overflow}张）` : ''}`);
        return;
      }

      setBench(nextBench);
      setBoard(nextBoard);

      if (preview.chargeGain > 0) {
        setCharge((c) => c + preview.chargeGain);
        sound.sellCharge();
        pushToast(`出售「${CARDS[card.cardId].name}」：蓄能 +${preview.chargeGain}（当前 ${charge + preview.chargeGain}）`);
      } else if (preview.coins > 0) {
        setGold((g) => g + preview.coins);
        sound.sellCoin();
        pushToast(`出售「${CARDS[card.cardId].name}」：获得 ${preview.coins} 枚金币`);
      } else {
        sound.sellCharge();
        pushToast(`出售「${CARDS[card.cardId].name}」：当前蓄能为 0，未产生百分比增量`);
      }
    },
    [bench, board, charge, pushToast, round],
  );

  const handleSortBench = useCallback(() => {
    sound.cardPlace();
    setBench((prev) => {
      const items = prev.filter((c): c is CardInstance => c !== null);
      items.sort((a, b) => {
        if (b.star !== a.star) return b.star - a.star;
        const rDiff = RARITY_RANK[CARDS[b.cardId].rarity] - RARITY_RANK[CARDS[a.cardId].rarity];
        if (rDiff !== 0) return rDiff;
        return a.cardId.localeCompare(b.cardId);
      });
      const padded: Array<CardInstance | null> = Array(MAX_BENCH_SLOTS).fill(null);
      items.forEach((c, idx) => {
        padded[idx] = c;
      });
      return padded;
    });
    setBenchPage(0);
    pushToast('已整理备战区卡牌');
  }, [pushToast]);

  const handleStartBattle = useCallback(() => {
    if (phase !== 'prep') return;
    const hasDeployedCard = board.slice(0, roundCfg.unlockedSlots).some(Boolean);
    if (!hasDeployedCard && (!hasShopThisRound || bench.some(Boolean))) return;
    sound.click();
    setPreBattlePowerSnapshot(permanentPower);
    const res = resolveCombat({
      board,
      round,
      charge,
      permanentPower,
    });
    setBattleResult(res);
    setPhase('battle_banner');
  }, [bench, board, charge, hasShopThisRound, permanentPower, phase, round, roundCfg.unlockedSlots]);

  const handleBattlePlaybackComplete = useCallback(() => {
    if (!battleResult) return;

    if (battleResult.goldFromCards > 0) {
      setGold((g) => g + battleResult.goldFromCards);
    }
    if (battleResult.finalPermanentPower !== permanentPower) {
      setPermanentPower(battleResult.finalPermanentPower);
    }
    if (battleResult.spawnedCards.length > 0) {
      const instances = battleResult.spawnedCards.map((c) => createCardInstance(c.cardId, c.star));
      const nextBench = [...bench];
      let overflow = 0;
      for (const inst of instances) {
        const emptyIdx = nextBench.findIndex((s) => s === null);
        if (emptyIdx === -1) {
          overflow++;
        } else {
          nextBench[emptyIdx] = inst;
        }
      }
      setBench(nextBench);
      setSpawnOverflowCount(overflow);
      if (overflow > 0) {
        pushToast(`备战仓库已满，${overflow} 张衍生卡牌未能入库`);
      }
    } else {
      setSpawnOverflowCount(0);
    }

    if (battleResult.passed) {
      sound.victory();
    } else {
      sound.heartBreak();
      sound.defeat();
      setHearts((h) => Math.max(0, h - 1));
    }

    setPhase('round_result');
  }, [battleResult, bench, permanentPower, pushToast]);

  const handleContinueAfterRoundResult = useCallback(() => {
    if (!battleResult) return;
    sound.click();

    const isGameOver = hearts <= 0;
    const isFinalRound = round === MAX_ROUNDS;

    if (isGameOver || isFinalRound) {
      const cleared = !isGameOver && battleResult.passed;
      if (cleared) {
        const prevCharRecord = records[selectedCharacter];
        const currentBest = prevCharRecord?.bestScore ?? 0;
        const beatBest = battleResult.finalScore > currentBest;
        setIsNewRecord(beatBest);
        const updatedRecord: RunRecord = {
          bestScore: Math.max(currentBest, battleResult.finalScore),
          bestLineup: beatBest
            ? board
                .filter((c): c is CardInstance => c !== null)
                .map((c) => ({ cardId: c.cardId, star: c.star }))
            : prevCharRecord?.bestLineup ?? [],
          bestArchetype: beatBest ? activeArchetype ?? undefined : prevCharRecord?.bestArchetype,
          clears: (prevCharRecord?.clears ?? 0) + 1,
          updatedAt: new Date().toISOString(),
        };
        const nextAll: AllCharacterRecords = {
          ...records,
          [selectedCharacter]: updatedRecord,
        };
        setRecords(nextAll);
        saveAllRecords(nextAll);
      } else {
        setIsNewRecord(false);
      }
      setPhase('final_result');
      return;
    }

    let rewardGold = roundCfg.baseGold;
    if (battleResult.bonus1Hit) rewardGold += 1;
    if (battleResult.bonus2Hit) rewardGold += 1;
    setGold((g) => g + rewardGold);

    setBattleResult(null);
    setRound((r) => r + 1);
    setPhase('round_banner');
  }, [activeArchetype, battleResult, board, hearts, records, round, roundCfg.baseGold, selectedCharacter]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (e.repeat) return;
        if (showCodex) {
          sound.click();
          setShowCodex(false);
        } else {
          openCodex();
        }
        return;
      }
      if (e.key === 'Escape' && showCodex) {
        e.preventDefault();
        e.stopImmediatePropagation();
        sound.click();
        setShowCodex(false);
        return;
      }
      if (showCodex) return;

      const lower = e.key.toLowerCase();
      if (lower === 'b') {
        if (phase === 'shop') {
          sound.click();
          setPhase('prep');
        } else if (phase === 'prep' && hasShopThisRound) {
          sound.click();
          setPhase('shop');
        }
      } else if (phase === 'prep') {
        if (lower === 'q' || lower === 'e') {
          sound.click();
          setBenchPage((p) => (p === 0 ? 1 : 0));
        } else if (lower === 't') {
          handleSortBench();
        } else if (lower === 'f') {
          sound.click();
          setDetailMode((d) => !d);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [handleSortBench, hasShopThisRound, openCodex, phase, showCodex]);

  const toggleMute = () => {
    const next = !muted;
    sound.setMuted(next);
    setMuted(next);
  };

  const toggleBgm = () => {
    const next = !bgmEnabled;
    sound.setBgmEnabled(next);
    setBgmEnabled(next);
    if (next && !muted) {
      sound.click();
    }
  };

  const allOwnedCards = [...bench, ...board].filter((c): c is CardInstance => c !== null);
  const currentCharBest = records[selectedCharacter]?.bestScore ?? 0;

  const game = (
    <div className="game-shell" inert={showCodex}>
      <div className="spooky-watermark" aria-hidden="true">
        <div className="spooky-watermark-row">SPOOKY FANGHOUSE NIGHT · SPOOKY FANGHOUSE NIGHT</div>
        <div className="spooky-watermark-row">FANGHOUSE NIGHT · SPOOKY FANGHOUSE NIGHT · SPOOKY</div>
        <div className="spooky-watermark-row">SPOOKY FANGHOUSE NIGHT · SPOOKY FANGHOUSE NIGHT</div>
        <div className="spooky-watermark-row">FANGHOUSE NIGHT · SPOOKY FANGHOUSE NIGHT · SPOOKY</div>
      </div>

      <div className="toast-stack">
        {toasts.map((t) => (
          <div key={t.id} className="toast-item">
            {t.text}
          </div>
        ))}
      </div>

      {phase === 'start' && (
        <StartScreen
          records={records}
          selectedCharacter={selectedCharacter}
          muted={muted}
          bgmEnabled={bgmEnabled}
          onSelectCharacter={setSelectedCharacter}
          onToggleMute={toggleMute}
          onToggleBgm={toggleBgm}
          onStart={startNewRun}
          onOpenCodex={openCodex}
        />
      )}

      {phase !== 'start' && phase !== 'battle' && (
        <div className="screen-layer">
          <TopHud
            round={round}
            hearts={hearts}
            charge={charge}
            permanentPower={permanentPower}
            characterId={selectedCharacter}
            activeArchetype={activeArchetype}
            gold={gold}
            muted={muted}
            bgmEnabled={bgmEnabled}
            onToggleMute={toggleMute}
            onToggleBgm={toggleBgm}
            onOpenCodex={openCodex}
            onRestart={startNewRun}
          />

          {phase === 'event' && (
            <EventModal
              round={round}
              events={currentEvents}
              board={board}
              bench={bench}
              disabled={showCodex}
              onConfirm={handleConfirmEvent}
            />
          )}

          {phase === 'starter_grant' && (
            <StarterGrantModal
              boxName={starterBoxName}
              cards={starterGrant}
              disabled={showCodex}
              onConfirm={() => {
                sound.click();
                setPhase('prep');
              }}
            />
          )}

          {phase === 'shop' && (
            <ShopView
              slots={shopSlots}
              gold={gold}
              freeRefreshes={freeRefreshes}
              duplicatePurchasesLeft={duplicatePurchasesLeft}
              minRarityPerRefresh={minRarityPerRefresh}
              benchCount={bench.filter(Boolean).length}
              maxBench={MAX_BENCH_SLOTS}
              allOwnedCards={allOwnedCards}
              onBuy={handleBuyFromShop}
              onRefresh={handleRefreshShop}
              onGoToPrep={() => {
                sound.click();
                setPhase('prep');
              }}
            />
          )}

          {(phase === 'prep' ||
            phase === 'round_banner' ||
            phase === 'battle_banner' ||
            phase === 'round_result' ||
            phase === 'final_result') && (
            <PrepView
              roundCfg={roundCfg}
              bench={bench}
              board={board}
              charge={charge}
              hasShop={hasShopThisRound}
              benchPage={benchPage}
              detailMode={detailMode}
              lastMerge={lastMerge}
              isActive={phase === 'prep' && !showCodex}
              onChangeBenchPage={setBenchPage}
              onToggleDetailMode={() => {
                sound.click();
                setDetailMode((d) => !d);
              }}
              onSortBench={handleSortBench}
              onMoveOrMerge={handleMoveOrMerge}
              onQuickDeploy={handleQuickDeploy}
              onSell={handleSellCard}
              onBackToShop={() => {
                sound.click();
                setPhase('shop');
              }}
              onStartBattle={handleStartBattle}
            />
          )}
        </div>
      )}

      {phase === 'battle' && battleResult && (
        <BattleView
          characterId={selectedCharacter}
          roundCfg={roundCfg}
          hearts={hearts}
          charge={charge}
          initialPermanentPower={preBattlePowerSnapshot}
          muted={muted}
          bgmEnabled={bgmEnabled}
          onToggleMute={toggleMute}
          onToggleBgm={toggleBgm}
          initialBoard={board}
          result={battleResult}
          onComplete={handleBattlePlaybackComplete}
        />
      )}

      {phase === 'round_banner' && (
        <PhaseBanner
          mode="prep"
          round={round}
          target={roundCfg.target}
          disabled={showCodex}
          onDismiss={handleDismissPrepBanner}
        />
      )}

      {phase === 'battle_banner' && (
        <PhaseBanner
          mode="battle"
          round={round}
          target={roundCfg.target}
          disabled={showCodex}
          onDismiss={() => {
            sound.click();
            setPhase('battle');
          }}
        />
      )}

      {phase === 'round_result' && battleResult && (
        <RoundResultModal
          roundCfg={roundCfg}
          hearts={hearts}
          result={battleResult}
          spawnOverflowCount={spawnOverflowCount}
          disabled={showCodex}
          onContinue={handleContinueAfterRoundResult}
        />
      )}

      {phase === 'final_result' && battleResult && (
        <FinalResultModal
          characterId={selectedCharacter}
          archetype={activeArchetype}
          cleared={hearts > 0 && battleResult.passed}
          finalScore={battleResult.finalScore}
          isNewRecord={isNewRecord}
          bestScore={Math.max(
            currentCharBest,
            battleResult.passed && hearts > 0 ? battleResult.finalScore : 0,
          )}
          charge={charge}
          permanentPower={permanentPower}
          lineup={board}
          onRestart={startNewRun}
          onBackHome={() => {
            sound.click();
            setPhase('start');
          }}
        />
      )}

    </div>
  );

  return (
    <>
      {game}
      {showCodex && (
        <CodexModal
          initialCharacter={selectedCharacter}
          initialArchetype={activeArchetype}
          onClose={() => setShowCodex(false)}
        />
      )}
    </>
  );
};
