import type { EntryRow } from './types'

// 示例数据：首次打开时播种，之后浏览器里的改动优先，重置才会回到这份。
// 各模块样例行结构一致，按模板批量生成，字段取值与历史手工登记版逐条相同。

type SeedSpec = {
  /** 登记编号前缀 */
  prefix: string
  /** 样例文本前缀 */
  sample: string
  /** 模块特有的前三个业务字段 */
  ownFields: [string, string, string]
  /** 需要按行号覆盖的固定取值（日期、编号、数值等） */
  fixed?: (no: number) => Record<string, string | number>
}

const STATUSES = ['草稿', '待确认', '已确认']

function buildRows(spec: SeedSpec): EntryRow[] {
  return STATUSES.map((status, index) => {
    const no = index + 1
    const row: EntryRow = {
      id: no,
      status,
      pending: status !== '已确认',
      abnormal: status === '待确认',
    }
    for (const field of spec.ownFields) row[field] = `${spec.sample}${no}`
    row['登记编号'] = `${spec.prefix}-000${no}`
    row['负责人'] = `${spec.sample}${no}`
    row['生效版本'] = `${spec.sample}${no}`
    row['附注'] = `${spec.sample}${no}`
    Object.assign(row, spec.fixed?.(no))
    return row
  })
}

const workDate = (no: number) => `2026-09-0${no}`

const SEED_SPECS: Record<string, SeedSpec> = {
  zone: {
    prefix: 'ZONE',
    sample: '测区登记样例',
    ownFields: ['测区名称', '坐标范围', '作业日期'],
    fixed: (no) => ({ 作业日期: workDate(no) }),
  },
  control: {
    prefix: 'CONT',
    sample: '控制点记样例',
    ownFields: ['点号', 'X坐标', 'Y坐标'],
  },
  leveling: {
    prefix: 'LEVE',
    sample: '水准观测样例',
    ownFields: ['起点号', '终点号', '高差值'],
  },
  traverse: {
    prefix: 'TRAV',
    sample: '导线记录样例',
    ownFields: ['测站编号', '前视点', '水平角'],
    fixed: (no) => ({ 测站编号: `TRAV-000${no}` }),
  },
  detail: {
    prefix: 'DETA',
    sample: '碎部点记样例',
    ownFields: ['点号', '地物名称', '连接关系'],
  },
  sketch: {
    prefix: 'SKET',
    sample: '外业草图样例',
    ownFields: ['图幅编号', '草图名称', '绘制人员'],
    fixed: (no) => ({ 图幅编号: `SKET-000${no}` }),
  },
  gnss: {
    prefix: 'GNSS',
    sample: '卫星定位样例',
    ownFields: ['点号', '卫星数量', '定位精度'],
    fixed: (no) => ({ 卫星数量: no * 10 }),
  },
  photo: {
    prefix: 'PHOT',
    sample: '实地拍照样例',
    ownFields: ['照片编号', '拍摄对象', '拍摄方位'],
    fixed: (no) => ({ 照片编号: `PHOT-000${no}` }),
  },
  instrument: {
    prefix: 'INST',
    sample: '仪器台账样例',
    ownFields: ['仪器编号', '检定日期', '精度等级'],
    fixed: (no) => ({ 仪器编号: `INST-000${no}`, 检定日期: workDate(no) }),
  },
  monument: {
    prefix: 'MONU',
    sample: '标石记录样例',
    ownFields: ['点号', '标石类型', '埋设日期'],
    fixed: (no) => ({ 埋设日期: workDate(no) }),
  },
  transform: {
    prefix: 'TRAN',
    sample: '坐标转换样例',
    ownFields: ['源坐标系', '目标系', '转换参数'],
  },
  boundary: {
    prefix: 'BOUN',
    sample: '界址记录样例',
    ownFields: ['界址点号', '相邻宗地', '边长距离'],
  },
  review: {
    prefix: 'REVI',
    sample: '内业审查样例',
    ownFields: ['图幅编号', '审查结论', '审查人员'],
    fixed: (no) => ({ 图幅编号: `REVI-000${no}` }),
  },
  report: {
    prefix: 'REPO',
    sample: '测绘报告样例',
    ownFields: ['项目名称', '完成日期', '提交单位'],
    fixed: (no) => ({ 完成日期: workDate(no) }),
  },
  archive: {
    prefix: 'ARCH',
    sample: '成果归档样例',
    ownFields: ['档案编号', '归档日期', '保管期限'],
    fixed: (no) => ({ 档案编号: `ARCH-000${no}`, 归档日期: workDate(no), 保管期限: workDate(no) }),
  },
  calc: {
    prefix: 'CALC',
    sample: '平差计算样例',
    ownFields: ['项目编号', '平差方法', '闭合精度'],
    fixed: (no) => ({ 项目编号: `CALC-000${no}` }),
  },
  metadata: {
    prefix: 'META',
    sample: '元数据录样例',
    ownFields: ['项目编号', '采用基准', '比例尺'],
    fixed: (no) => ({ 项目编号: `META-000${no}` }),
  },
  handover: {
    prefix: 'HAND',
    sample: '外业交接样例',
    ownFields: ['交出人员', '接手人员', '交接区域'],
  },
}

export const SEED_ROWS: Record<string, EntryRow[]> = Object.fromEntries(
  Object.entries(SEED_SPECS).map(([key, spec]) => [key, buildRows(spec)]),
)
