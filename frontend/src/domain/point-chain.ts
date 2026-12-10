import type { EntryRow } from '@/data/types'

/**
 * 碎部点链识别 —— 「连接关系」逐段精确比对图幅编号。
 *
 * 连接关系按既有格式登记，可写多段（逗号、顿号、分号、空白或斜杠分隔），
 * 一个有独立关联资格的碎部点因此可以同时属于两幅图。识别点链时每段必须
 * 完整等于图幅编号：「SK-10」只是 SK-10 的点，不能再被 SK-1 吞进送审依据。
 */

const SEGMENT_SPLIT = /[,，、;；/\s]+/

/** 把登记的连接关系拆成独立图幅编号（只解析读取，不改动既有登记格式） */
export function parseSheetRefs(connection: unknown): string[] {
  return String(connection ?? '')
    .split(SEGMENT_SPLIT)
    .map((token) => token.trim())
    .filter(Boolean)
}

/** 已撤回的碎部点不再具备关联资格，不得进入任何图幅的送审点链 */
export function detailQualified(detail: EntryRow): boolean {
  return String(detail.status) !== '已撤回'
}

/** 碎部点是否实际挂在指定图幅：有资格且连接关系逐段精确命中图幅编号 */
export function detailLinkedToSheet(detail: EntryRow, sheetNo: unknown): boolean {
  const sheet = String(sheetNo ?? '').trim()
  if (!sheet || !detailQualified(detail)) return false
  return parseSheetRefs(detail['连接关系']).includes(sheet)
}
