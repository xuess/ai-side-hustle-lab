import { Icon, Reveal, SectionHead } from './ui'

const antiPatterns = [
  {
    title: '先买一堆 AI 工具 / 课程',
    body: '你买的是“我在进步”的感觉，不是需求。先用免费额度做出 3 个样品，再为工具付费。',
  },
  {
    title: '做“通用 AI 工具”',
    body: '没有场景的 AI 产品，没人会付费。先服务 10 个具体的人，再考虑产品化。',
  },
  {
    title: '用 AI 批量生成垃圾内容',
    body: '平台在清理低质、搬运和同质化内容。AI 内容要有人工判断、事实核查和标识。',
  },
  {
    title: '卖“AI 投资稳赚” / 荐股',
    body: '没有牌照不要荐股、不要承诺收益、不要代客理财。投资方向只做研究支持、内容或工具。',
  },
  {
    title: '承诺数字人“无人直播躺赚”',
    body: '平台对无人直播/AI 数字人有明确规则。先测账号、测违规、测转化，再卖服务。',
  },
  {
    title: '先做产品再找用户',
    body: '先卖 10 次服务，再做模板/工具。首单前不要写完整产品、不要囤设备。',
  },
  {
    title: '不签授权、不标 AI',
    body: '肖像、声音、品牌、音乐、数据都要授权；AI 生成内容按平台要求标识。',
  },
  {
    title: '没有止损线',
    body: '“再坚持一下”是最贵的四个字。提前写下：什么信号出现，就换方向。',
  },
]

const sources = [
  {
    label: 'OpenAI Usage Policies',
    url: 'https://openai.com/policies/usage-policies/',
    note: 'AI 工具的使用边界与内容限制。',
  },
  {
    label: 'Anthropic Usage Policy',
    url: 'https://www.anthropic.com/legal/aup',
    note: '模型服务的使用边界，做 B2B 服务前先读。',
  },
  {
    label: 'YouTube 合作伙伴计划',
    url: 'https://support.google.com/youtube/answer/1311392',
    note: '无脸频道变现门槛与内容政策，以官方最新为准。',
  },
  {
    label: '国家网信办',
    url: 'https://www.cac.gov.cn/',
    note: 'AI 生成内容标识、数据与算法相关法规入口。',
  },
  {
    label: '中国证监会',
    url: 'http://www.csrc.gov.cn/',
    note: '证券投资咨询、荐股与投资者保护相关规则。',
  },
  {
    label: '市场监管总局',
    url: 'https://www.samr.gov.cn/',
    note: '广告法、虚假宣传、价格与平台经营规则入口。',
  },
]

export function AntiPatterns() {
  return (
    <section className="section anti" id="anti">
      <div className="container">
        <SectionHead
          index="08"
          eyebrow="ANTI-PATTERNS"
          title={
            <>
              先别做这些。
              <br />
              它们看起来像 AI 副业。
            </>
          }
          sub="AI 副业失败，很少是因为工具不够强，更多是因为把力气花在了不产生交易的地方。"
        />

        <div className="anti-grid">
          {antiPatterns.map((item, index) => (
            <Reveal key={item.title} delay={Math.min(index, 5) * 45}>
              <div className="anti-item">
                <span className="anti-x">×</span>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-cta">
        <div className="container">
          <Reveal>
            <span className="eyebrow">START SMALL, START NOW</span>
            <h2>
              用 AI 做副业，
              <br />
              <span className="accent">先卖一次结果</span>。
            </h2>
            <p>
              不用先学 100 个工具，不用辞职，不用 all in。选一个场景，做出一个样品，发出第一条消息，收到第一笔定金。
            </p>
            <div className="footer-actions">
              <a className="btn btn-primary" href="#quiz">
                3 分钟找方向
                <Icon name="arrow" />
              </a>
              <a className="btn btn-ghost" href="./dashboard.html" target="_blank" rel="noreferrer">
                打开个人作战室
              </a>
              <a className="btn btn-ghost" href="#map">
                回到方向地图
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="container footer-grid">
        <div className="footer-brand">
          <a className="brand" href="#top">
            <span className="brand-mark">AI</span>
            <span className="brand-text">
              <strong>AI 副业实验室</strong>
              <small>AI SIDE HUSTLE LAB</small>
            </span>
          </a>
          <p>
            这不是 AI 成功学。这是一份交付手册：先卖结果，再谈工具；先服务，再产品；AI 做 70%，人做 30%。
          </p>
        </div>

        <div className="footer-links">
          <span className="footer-label">地图</span>
          <a href="#map">16 个方向</a>
          <a href="#quiz">方向选择器</a>
          <a href="#plan">90 天计划</a>
          <a href="#scripts">首单脚本</a>
        </div>

        <div className="footer-links">
          <span className="footer-label">工具</span>
          <a href="./dashboard.html" target="_blank" rel="noreferrer">
            个人作战室
          </a>
          <a href="./advisor-lab.html" target="_blank" rel="noreferrer">
            顾问实验室
          </a>
          <a href="./game.html" target="_blank" rel="noreferrer">
            摸鱼小院 Demo
          </a>
          <a href="./video-service.html" target="_blank" rel="noreferrer">
            AI 视频服务页
          </a>
          <a href="./asset-allocation.html" target="_blank" rel="noreferrer">
            资产配置专题
          </a>
          <a href="#brainstorms">脑洞池</a>
          <a href="#budget">预算分配</a>
          <a href="#anti">避坑清单</a>
          <a href="#top">回到顶部</a>
        </div>
      </div>

      <div className="container footer-notes">
        <details className="sources">
          <summary>数据口径、合规与延伸阅读</summary>
          <p>
            站内收入区间来自 2026 年公开报道、平台报价和从业者访谈的交叉参考，不是承诺，也不构成投资、法律、税务或证券建议。不同城市、行业、个人能力差异很大，实际收入可能显著低于或高于区间。AI 生成内容请按平台要求标识；涉及肖像、声音、版权、数据、广告、金融、医疗、法律等服务，请先核对当地法规与平台规则。副业收入请依法申报。
          </p>
          <ul>
            {sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noreferrer">
                  {source.label}
                  <Icon name="external" size={12} />
                </a>
                <span>{source.note}</span>
              </li>
            ))}
          </ul>
        </details>

        <div className="footer-bottom">
          <span>© 2026 AI 副业实验室 · Made for the first AI-powered ¥10,000.</span>
          <span>不荐股、不承诺收益。先照顾好自己，再照顾生意。</span>
        </div>
      </div>
    </footer>
  )
}
