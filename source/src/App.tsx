import { useEffect, useMemo, useState } from 'react'
import {
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Building2,
  Clock3,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  X,
} from 'lucide-react'
import { publications } from './data/publications'

const navigation = [
  { href: '#about', label: '关于', english: 'About' },
  { href: '#research', label: '研究', english: 'Research' },
  { href: '#publications', label: '论文', english: 'Publications' },
  { href: '#teaching', label: '教学', english: 'Teaching' },
]

const content = {
  en: {
    skip: 'Skip to main content',
    homeLabel: 'Bo Li academic homepage',
    mainNavigation: 'Main navigation',
    mobileNavigation: 'Mobile navigation',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    languageLabel: '切换到中文版',
    languageLink: '中文',
    languageHref: './zh/',
    profileLabel: 'Profile',
    photoAlt: 'Portrait of Bo Li',
    name: 'Bo Li',
    alternateName: '黎波',
    role: 'Tenured Associate Professor',
    department: 'Department of Management Science and Engineering',
    affiliation: 'School of Economics and Management, Tsinghua University',
    office: 'Room B404, Lihua Building',
    hours: 'Office hours: By email appointment',
    facultyProfile: 'Tsinghua SEM Faculty Profile',
    aboutLead: 'I am a tenured associate professor in the Department of Management Science and Engineering at the School of Economics and Management, Tsinghua University. My research focuses on complex data-driven decision-making and prediction, as well as artificial intelligence in economics and society.',
    aboutBody: 'Since 2006, I have served the School of Economics and Management at Tsinghua University as an assistant professor, associate professor, and tenured associate professor. My research explores applications of data science, causal inference, and machine learning in economics, management, and online platforms.',
    research: [
      {
        title: 'Statistics and learning in complex and interactive settings',
        description: 'Develop statistical inference and learning tools for complex, interactive data to enable principled prediction, decision-making, and mechanism design across economic and management settings.',
      },
      {
        title: 'AI systems as collective economic infrastructure',
        description: 'Investigate learning and AI-enabled systems within platform ecosystems and social contexts, where collective intelligence arises from aligned incentives, uncertainty management, and multi-agent interaction.',
      },
    ],
    education: [
      { year: '2002', degree: 'B.S. in Mathematics', school: 'Peking University' },
      { year: '2006', degree: 'Ph.D. in Statistics', school: 'University of California, Berkeley' },
    ],
    experienceTitle: 'Professional experience',
    experience: "Since 2006, I have served the School of Economics and Management at Tsinghua University as an assistant professor, associate professor, and tenured associate professor. I have led projects supported by the National Natural Science Foundation of China, the Beijing Young Talents Program, and Tsinghua University's independent research program, as well as industry collaborations with Tencent, ByteDance, and other companies. I received the 'My Favorite Teacher' honor at the fourth Tsinghua University Qingyun Zhuguang Awards.",
    publicationNote: `${publications.length} publications, listed in the order of the original faculty profile.`,
    scholarUrl: 'https://scholar.google.com/citations?hl=zh-CN&user=GaJXFWMAAAAJ',
    filterLabel: 'Publication filters',
    searchLabel: 'Search publications, authors, journals, or conferences',
    searchPlaceholder: 'Search publications, authors, journals, or conferences…',
    clearSearch: 'Clear search',
    yearLabel: 'Filter by publication year',
    allYears: 'All years',
    resetFilters: 'Reset filters',
    emptyTitle: 'No publications found',
    emptyBody: 'Try a different keyword or year.',
    viewAll: 'View all publications',
    courses: ['Probability and Mathematical Statistics', 'Advanced Mathematical Statistics', 'Big Data Analytics'],
    footerAffiliation: 'School of Economics and Management, Tsinghua University · Department of Management Science and Engineering',
    backToTop: 'Back to top',
  },
  zh: {
    skip: '跳至主要内容',
    homeLabel: '黎波个人学术主页',
    mainNavigation: '主要导航',
    mobileNavigation: '移动端导航',
    openMenu: '打开导航菜单',
    closeMenu: '关闭导航菜单',
    languageLabel: 'Switch to English version',
    languageLink: 'English',
    languageHref: '../',
    profileLabel: '个人资料',
    photoAlt: '黎波教授',
    name: '黎波',
    alternateName: 'Bo Li',
    role: '长聘副教授',
    department: '管理科学与工程系',
    affiliation: '清华大学经济管理学院',
    office: '李华楼 B404',
    hours: '开放时间：邮件预约',
    facultyProfile: '清华经管教师主页',
    aboutLead: '我是清华大学经济管理学院管理科学与工程系长聘副教授，主要研究复杂数据驱动的决策与预测、人工智能与经济社会。',
    aboutBody: '2006 年至今，我先后担任清华大学经济管理学院助理教授、副教授、长聘副教授。我的研究关注数据科学、因果推断与机器学习方法在经济管理和线上平台中的应用。',
    research: [
      {
        title: '复杂交互情境下的统计与学习',
        description: '面向复杂、交互式数据，发展统计推断与学习工具，为经济管理场景中的预测、决策与机制设计提供严谨的方法基础。',
      },
      {
        title: '人工智能系统作为集体性经济基础设施',
        description: '研究平台生态与社会情境中的学习与人工智能赋能系统，关注如何通过激励协调、不确定性管理和多智能体交互形成集体智能。',
      },
    ],
    education: [
      { year: '2002', degree: '数学学士', school: '北京大学' },
      { year: '2006', degree: '统计学博士', school: '加州大学伯克利分校' },
    ],
    experienceTitle: '工作经历',
    experience: '2006 年至今，先后担任清华大学经济管理学院助理教授、副教授、长聘副教授，主持国家自然科学基金青年项目、面上项目，北京市青年英才计划项目，清华大学自主科研项目，及腾讯、字节跳动等公司合作项目。曾获得第四届清华大学“清韵烛光”我最喜爱的教师称号。',
    publicationNote: `共 ${publications.length} 条题录，按原主页顺序排列。`,
    scholarUrl: 'https://scholar.google.com/citations?hl=zh-CN&user=GaJXFWMAAAAJ',
    filterLabel: '论文筛选',
    searchLabel: '搜索论文、作者或期刊会议',
    searchPlaceholder: '搜索论文、作者或期刊会议…',
    clearSearch: '清空搜索',
    yearLabel: '按发表年份筛选',
    allYears: '全部年份',
    resetFilters: '重置筛选',
    emptyTitle: '没有匹配的论文',
    emptyBody: '请尝试其他关键词或年份。',
    viewAll: '查看全部论文',
    courses: ['概率论与数理统计', '高等数理统计', '大数据分析'],
    footerAffiliation: '清华大学经济管理学院 · 管理科学与工程系',
    backToTop: '回到顶部',
  },
}

function getYear(citation: string) {
  return citation.match(/\((?:19|20)\d{2}\)/)?.[0].slice(1, -1) ?? 'Other'
}

function Citation({ children }: { children: string }) {
  const parts = children.split(/(Bo Li|黎波|\(Oral\)|\(Spotlight\))/g)
  return (
    <>
      {parts.map((part, index) => {
        if (part === 'Bo Li' || part === '黎波') {
          return <strong className="author-self" key={`${part}-${index}`}>{part}</strong>
        }
        if (part === '(Oral)' || part === '(Spotlight)') {
          return <strong className="distinction" key={`${part}-${index}`}>{part}</strong>
        }
        return part
      })}
    </>
  )
}

export default function App() {
  const isZh = /(^|\/)zh(?:\/|$)/.test(window.location.pathname)
  const language = isZh ? 'zh' : 'en'
  const copy = content[language]
  const photoSrc = isZh ? '../images/bo-li.webp' : './images/bo-li.webp'
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [year, setYear] = useState('all')

  const years = useMemo(
    () => Array.from(new Set(publications.map(getYear))).sort((a, b) => Number(b) - Number(a)),
    [],
  )

  const filteredPublications = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase()
    return publications
      .map((citation, index) => ({ citation, number: index + 1 }))
      .filter(({ citation }) => {
        const matchesYear = year === 'all' || getYear(citation) === year
        const matchesQuery = !normalizedQuery || citation.toLocaleLowerCase().includes(normalizedQuery)
        return matchesYear && matchesQuery
      })
  }, [query, year])

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  const closeMenu = () => setMenuOpen(false)
  const resetFilters = () => {
    setQuery('')
    setYear('all')
  }

  return (
    <>
      <a className="skip-link" href="#main-content">{copy.skip}</a>
      <header className="masthead">
        <div className="masthead-inner">
          <a className="site-title" href="#about" aria-label={copy.homeLabel} onClick={closeMenu}>
            Bo Li <span lang="zh-CN">黎波</span>
          </a>
          <nav className="desktop-nav" aria-label={copy.mainNavigation}>
            {navigation.map((item) => (
              <a href={item.href} key={item.href} lang="en">{item.english}</a>
            ))}
          </nav>
          <a
            className="language-switch"
            href={copy.languageHref}
            lang={isZh ? 'en' : 'zh-CN'}
            aria-label={copy.languageLabel}
            onClick={closeMenu}
          >
            <span>{copy.languageLink}</span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? copy.closeMenu : copy.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
        <nav
          id="mobile-navigation"
          className={`mobile-nav${menuOpen ? ' is-open' : ''}`}
          aria-label={copy.mobileNavigation}
          hidden={!menuOpen}
        >
          {navigation.map((item) => (
            <a href={item.href} key={item.href} onClick={closeMenu}>
              {isZh ? (
                <><span>{item.label}</span><span lang="en">{item.english}</span></>
              ) : (
                item.english
              )}
            </a>
          ))}
        </nav>
      </header>

      <main id="main-content" className="page-shell">
        <aside className="profile-column" aria-label={copy.profileLabel}>
          <div className="profile-card">
            <img
              className="profile-photo"
              src={photoSrc}
              width="899"
              height="1100"
              alt={copy.photoAlt}
              fetchPriority="high"
            />
            <div className="profile-heading">
              <h1>{copy.name}</h1>
              <p className="english-name" lang={isZh ? 'en' : 'zh-CN'}>{copy.alternateName}</p>
              <p className="role">{copy.role}</p>
              <p className="department">{copy.department}</p>
              <a className="affiliation" href="https://www.sem.tsinghua.edu.cn/" target="_blank" rel="noreferrer">
                {copy.affiliation}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>

            <address className="contact-list">
              <a href="mailto:libo@sem.tsinghua.edu.cn">
                <Mail aria-hidden="true" />
                <span>libo@sem.tsinghua.edu.cn</span>
              </a>
              <a href="tel:+861062795143">
                <Phone aria-hidden="true" />
                <span>+86 (10) 6279 5143</span>
              </a>
              <div>
                <MapPin aria-hidden="true" />
                <span>{copy.office}</span>
              </div>
              <div>
                <Clock3 aria-hidden="true" />
                <span>{copy.hours}</span>
              </div>
            </address>

            <div className="profile-links">
              <a href={copy.scholarUrl} target="_blank" rel="noreferrer">
                <GraduationCap aria-hidden="true" />
                <span>Google Scholar</span>
                <ArrowUpRight className="link-arrow" aria-hidden="true" />
              </a>
              <a href={isZh ? 'https://www.sem.tsinghua.edu.cn/info/1210/31951.htm' : 'https://www.sem.tsinghua.edu.cn/en/info/1233/6986.htm'} target="_blank" rel="noreferrer">
                <Building2 aria-hidden="true" />
                <span>{copy.facultyProfile}</span>
                <ArrowUpRight className="link-arrow" aria-hidden="true" />
              </a>
            </div>
          </div>
        </aside>

        <div className="content-column">
          <section id="about" className="section about-section" aria-labelledby="about-title">
            <h2 id="about-title">
              {isZh ? <>关于我 <span lang="en">About me</span></> : 'About me'}
            </h2>
            <p className="about-lead">{copy.aboutLead}</p>
            <p>{copy.aboutBody}</p>
          </section>

          <section id="research" className="section" aria-labelledby="research-title">
            <h2 id="research-title">
              {isZh ? <>研究领域 <span lang="en">Research interests</span></> : 'Research interests'}
            </h2>
            <ul className="research-list">
              {copy.research.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section id="education" className="section" aria-labelledby="education-title">
            <h2 id="education-title">
              {isZh ? <>教育与工作经历 <span lang="en">Education &amp; experience</span></> : 'Education & experience'}
            </h2>
            <div className="education-list">
              {copy.education.map((item) => (
                <div className="education-item" key={item.year}>
                  <time>{item.year}</time>
                  <div>
                    <h3>{item.degree}</h3>
                    <p>{item.school}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="experience-block">
              <h3>{copy.experienceTitle}</h3>
              <p>{copy.experience}</p>
            </div>
          </section>

          <section id="publications" className="section publications-section" aria-labelledby="publications-title">
            <div className="section-heading-row">
              <div>
                <h2 id="publications-title">
                  {isZh ? <>学术成果 <span lang="en">Publications</span></> : 'Publications'}
                </h2>
                <p className="section-note">{copy.publicationNote}</p>
              </div>
              <a className="scholar-link" href={copy.scholarUrl} target="_blank" rel="noreferrer">
                Google Scholar <ArrowUpRight aria-hidden="true" />
              </a>
            </div>

            <div className="publication-tools" aria-label={copy.filterLabel}>
              <label className="search-field">
                <span className="sr-only">{copy.searchLabel}</span>
                <Search aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={copy.searchPlaceholder}
                />
                {query && (
                  <button type="button" onClick={() => setQuery('')} aria-label={copy.clearSearch}>
                    <X aria-hidden="true" />
                  </button>
                )}
              </label>
              <label className="year-field">
                <span className="sr-only">{copy.yearLabel}</span>
                <select value={year} onChange={(event) => setYear(event.target.value)}>
                  <option value="all">{copy.allYears}</option>
                  {years.map((item) => <option value={item} key={item}>{isZh ? `${item} 年` : item}</option>)}
                </select>
              </label>
            </div>

            <div className="results-meta" aria-live="polite">
              {isZh
                ? `显示 ${filteredPublications.length} / ${publications.length} 条`
                : `Showing ${filteredPublications.length} of ${publications.length} publications`}
              {(query || year !== 'all') && (
                <button type="button" onClick={resetFilters}>{copy.resetFilters}</button>
              )}
            </div>

            {filteredPublications.length > 0 ? (
              <ol className="publication-list">
                {filteredPublications.map(({ citation, number }) => (
                  <li key={number} value={number}>
                    <p><Citation>{citation}</Citation></p>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="empty-state">
                <BookOpen aria-hidden="true" />
                <h3>{copy.emptyTitle}</h3>
                <p>{copy.emptyBody}</p>
                <button type="button" onClick={resetFilters}>{copy.viewAll}</button>
              </div>
            )}
          </section>

          <section id="teaching" className="section teaching-section" aria-labelledby="teaching-title">
            <h2 id="teaching-title">
              {isZh ? <>讲授课程 <span lang="en">Teaching</span></> : 'Teaching'}
            </h2>
            <ul className="course-list">
              {copy.courses.map((course) => (
                <li key={course}><span>{course}</span></li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <strong>{isZh ? '黎波 · Bo Li' : 'Bo Li · 黎波'}</strong>
            <p>{copy.footerAffiliation}</p>
          </div>
          <a className="back-to-top" href="#about">
            {copy.backToTop} <ArrowUp aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  )
}
