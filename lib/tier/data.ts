import snapshot0 from "@data/tier/history/2027-01-01.json";
import snapshot1 from "@data/tier/history/2026-12-31.json";
import snapshot2 from "@data/tier/history/2026-12-30.json";
import snapshot3 from "@data/tier/history/2026-12-29.json";
import snapshot4 from "@data/tier/history/2026-12-28.json";
import snapshot5 from "@data/tier/history/2026-12-27.json";
import snapshot6 from "@data/tier/history/2026-12-26.json";
import snapshot7 from "@data/tier/history/2026-11-27.json";
import snapshot8 from "@data/tier/history/2026-11-25.json";
import snapshot9 from "@data/tier/history/2026-11-24.json";
import snapshot10 from "@data/tier/history/2026-11-23.json";
import snapshot11 from "@data/tier/history/2026-11-22.json";
import snapshot12 from "@data/tier/history/2026-11-21.json";
import snapshot13 from "@data/tier/history/2026-11-20.json";
import snapshot14 from "@data/tier/history/2026-11-19.json";
import snapshot15 from "@data/tier/history/2026-11-18.json";
import snapshot16 from "@data/tier/history/2026-11-17.json";
import snapshot17 from "@data/tier/history/2026-11-16.json";
import snapshot18 from "@data/tier/history/2026-11-15.json";
import snapshot19 from "@data/tier/history/2026-11-14.json";
import snapshot20 from "@data/tier/history/2026-11-13.json";
import snapshot21 from "@data/tier/history/2026-11-12.json";
import snapshot22 from "@data/tier/history/2026-11-11.json";
import snapshot23 from "@data/tier/history/2026-11-10.json";
import snapshot24 from "@data/tier/history/2026-11-09.json";
import snapshot25 from "@data/tier/history/2026-11-08.json";
import snapshot26 from "@data/tier/history/2026-11-07.json";
import snapshot27 from "@data/tier/history/2026-11-06.json";
import snapshot28 from "@data/tier/history/2026-11-05.json";
import snapshot29 from "@data/tier/history/2026-11-04.json";
import snapshot30 from "@data/tier/history/2026-11-03.json";
import snapshot31 from "@data/tier/history/2026-11-02.json";
import snapshot32 from "@data/tier/history/2026-11-01.json";
import snapshot33 from "@data/tier/history/2026-10-31.json";
import snapshot34 from "@data/tier/history/2026-10-30.json";
import snapshot35 from "@data/tier/history/2026-10-27.json";
import snapshot36 from "@data/tier/history/2026-10-26.json";
import snapshot37 from "@data/tier/history/2026-10-25.json";
import snapshot38 from "@data/tier/history/2026-10-24.json";
import snapshot39 from "@data/tier/history/2026-10-23.json";
import snapshot40 from "@data/tier/history/2026-10-20.json";
import snapshot41 from "@data/tier/history/2026-10-19.json";
import snapshot42 from "@data/tier/history/2026-10-17.json";
import snapshot43 from "@data/tier/history/2026-10-16.json";
import snapshot44 from "@data/tier/history/2026-10-15.json";
import snapshot45 from "@data/tier/history/2026-10-14.json";
import snapshot46 from "@data/tier/history/2026-10-13.json";
import snapshot47 from "@data/tier/history/2026-10-12.json";
import snapshot48 from "@data/tier/history/2026-10-11.json";
import snapshot49 from "@data/tier/history/2026-10-10.json";
import snapshot50 from "@data/tier/history/2026-09-27.json";
import snapshot51 from "@data/tier/history/2026-09-12.json";
import snapshot52 from "@data/tier/history/2026-09-08.json";
import snapshot53 from "@data/tier/history/2026-09-04.json";
import snapshot54 from "@data/tier/history/2026-09-03.json";
import type { Dimensions, EventStream, Index, Snapshot, TierChange } from "@/lib/tier/types";
import historyIndex from "@data/tier/history_index.json";
import dimensionPack from "@data/tier/dimensions.json";
import eventPack from "@data/tier/events.json";

/**
 * 榜的数据在构建期静态打包：没有运行时 fetch，也就没有 BASE_URL 与加载失败分支。
 * history_index.json 是公开数据协议；快照在构建期静态打包，避免运行时请求。
 */
const SNAPSHOTS: Record<string, Snapshot> = {
  "history/2027-01-01.json": snapshot0 as unknown as Snapshot,
  "history/2026-12-31.json": snapshot1 as unknown as Snapshot,
  "history/2026-12-30.json": snapshot2 as unknown as Snapshot,
  "history/2026-12-29.json": snapshot3 as unknown as Snapshot,
  "history/2026-12-28.json": snapshot4 as unknown as Snapshot,
  "history/2026-12-27.json": snapshot5 as unknown as Snapshot,
  "history/2026-12-26.json": snapshot6 as unknown as Snapshot,
  "history/2026-11-27.json": snapshot7 as unknown as Snapshot,
  "history/2026-11-25.json": snapshot8 as unknown as Snapshot,
  "history/2026-11-24.json": snapshot9 as unknown as Snapshot,
  "history/2026-11-23.json": snapshot10 as unknown as Snapshot,
  "history/2026-11-22.json": snapshot11 as unknown as Snapshot,
  "history/2026-11-21.json": snapshot12 as unknown as Snapshot,
  "history/2026-11-20.json": snapshot13 as unknown as Snapshot,
  "history/2026-11-19.json": snapshot14 as unknown as Snapshot,
  "history/2026-11-18.json": snapshot15 as unknown as Snapshot,
  "history/2026-11-17.json": snapshot16 as unknown as Snapshot,
  "history/2026-11-16.json": snapshot17 as unknown as Snapshot,
  "history/2026-11-15.json": snapshot18 as unknown as Snapshot,
  "history/2026-11-14.json": snapshot19 as unknown as Snapshot,
  "history/2026-11-13.json": snapshot20 as unknown as Snapshot,
  "history/2026-11-12.json": snapshot21 as unknown as Snapshot,
  "history/2026-11-11.json": snapshot22 as unknown as Snapshot,
  "history/2026-11-10.json": snapshot23 as unknown as Snapshot,
  "history/2026-11-09.json": snapshot24 as unknown as Snapshot,
  "history/2026-11-08.json": snapshot25 as unknown as Snapshot,
  "history/2026-11-07.json": snapshot26 as unknown as Snapshot,
  "history/2026-11-06.json": snapshot27 as unknown as Snapshot,
  "history/2026-11-05.json": snapshot28 as unknown as Snapshot,
  "history/2026-11-04.json": snapshot29 as unknown as Snapshot,
  "history/2026-11-03.json": snapshot30 as unknown as Snapshot,
  "history/2026-11-02.json": snapshot31 as unknown as Snapshot,
  "history/2026-11-01.json": snapshot32 as unknown as Snapshot,
  "history/2026-10-31.json": snapshot33 as unknown as Snapshot,
  "history/2026-10-30.json": snapshot34 as unknown as Snapshot,
  "history/2026-10-27.json": snapshot35 as unknown as Snapshot,
  "history/2026-10-26.json": snapshot36 as unknown as Snapshot,
  "history/2026-10-25.json": snapshot37 as unknown as Snapshot,
  "history/2026-10-24.json": snapshot38 as unknown as Snapshot,
  "history/2026-10-23.json": snapshot39 as unknown as Snapshot,
  "history/2026-10-20.json": snapshot40 as unknown as Snapshot,
  "history/2026-10-19.json": snapshot41 as unknown as Snapshot,
  "history/2026-10-17.json": snapshot42 as unknown as Snapshot,
  "history/2026-10-16.json": snapshot43 as unknown as Snapshot,
  "history/2026-10-15.json": snapshot44 as unknown as Snapshot,
  "history/2026-10-14.json": snapshot45 as unknown as Snapshot,
  "history/2026-10-13.json": snapshot46 as unknown as Snapshot,
  "history/2026-10-12.json": snapshot47 as unknown as Snapshot,
  "history/2026-10-11.json": snapshot48 as unknown as Snapshot,
  "history/2026-10-10.json": snapshot49 as unknown as Snapshot,
  "history/2026-09-27.json": snapshot50 as unknown as Snapshot,
  "history/2026-09-12.json": snapshot51 as unknown as Snapshot,
  "history/2026-09-08.json": snapshot52 as unknown as Snapshot,
  "history/2026-09-04.json": snapshot53 as unknown as Snapshot,
  "history/2026-09-03.json": snapshot54 as unknown as Snapshot,
};

export async function loadIndex(): Promise<Index> {
  return historyIndex as unknown as Index;
}

export async function loadSnapshot(file: string): Promise<Snapshot> {
  const snap = SNAPSHOTS[file];
  if (!snap) throw new Error(`内置数据缺少快照：${file}`);
  return snap;
}

/** 维度数据包（能力时差地图）。缺失时返回 null —— 增强项不该拖垮整页。 */
export async function loadDimensions(): Promise<Dimensions | null> {
  return dimensionPack as unknown as Dimensions;
}

/** 事件流数据包（事件轴）。同样允许缺失。 */
export async function loadEvents(): Promise<EventStream | null> {
  return eventPack as unknown as EventStream;
}

/**
 * 取最近一组有实际档位变化的快照差异。
 * 旧快照没有 company_id，所以按厂商名做回退，避免 DeepSeek 这类跨版本记录断开。
 */
export function recentTierChanges(index: Index, snaps: Record<string, Snapshot>): TierChange[] {
  const order = [...index.snapshots].sort((a, b) => a.as_of.localeCompare(b.as_of));
  let latest: TierChange[] = [];
  const rowKey = (row: Snapshot["rows"][number]) => (row.company_id ?? row.name).trim().toLocaleLowerCase();

  for (let i = 1; i < order.length; i += 1) {
    const from = snaps[order[i - 1].as_of];
    const to = snaps[order[i].as_of];
    if (!from || !to) continue;

    const fromRows = new Map(from.rows.map((row) => [rowKey(row), row]));
    const changes = to.rows
      .flatMap((row) => {
        const previous = fromRows.get(rowKey(row));
        if (!previous || previous.tier === row.tier) return [];
        return [{
          company: row.name,
          company_id: row.company_id,
          fromTier: previous.tier,
          toTier: row.tier,
          fromAsOf: from.as_of,
          asOf: to.as_of,
        }];
      })
      .sort((a, b) => a.company.localeCompare(b.company));

    if (changes.length > 0) latest = changes;
  }

  return latest;
}
