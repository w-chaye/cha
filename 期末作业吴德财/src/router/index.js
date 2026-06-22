import { createRouter, createWebHistory } from 'vue-router'

// ========== 一级页面组件（原有） ==========
import Home from '../views/Home.vue'
import About from '../views/About.vue'
import Visit from '../views/Visit.vue'
import ExhibitPermanent from '../views/ExhibitPermanent.vue'
import ExhibitTemporary from '../views/ExhibitTemporary.vue'
import NewsPage from '../views/NewsPage.vue'
import NewsDetail from '../views/NewsDetail.vue'
import CollectionPage from '../views/CollectionPage.vue'
import ResearchPage from '../views/ResearchPage.vue'
import EventList from '../views/EventList.vue'
import EventDetail from '../views/EventDetail.vue'
import Cultural from '../views/Cultural.vue'
import Contact from '../views/Contact.vue'
import Pay from '../views/Pay.vue'

// ========== 原有二级子页面 ==========
import VisitTime from '../views/visit/Time.vue'
import VisitReserve from '../views/visit/Reserve.vue'
import VisitTraffic from '../views/visit/Traffic.vue'

import PerIntro from '../views/permanent/Intro.vue'
import PerExhibit from '../views/permanent/Exhibit.vue'

import TemNow from '../views/temporary/Now.vue'
import TemHistory from '../views/temporary/History.vue'

import ColPorcelain from '../views/collection/Porcelain.vue'
import ColJade from '../views/collection/Jade.vue'

// ========== 【新增】走进博物院 组件 ==========
import MuseumOverview from '../views/museum/Overview.vue'
import MuseumOrganize from '../views/museum/Organize.vue'
import MuseumLeader from '../views/museum/Leader.vue'
import MuseumParty from '../views/museum/Party.vue'

// ========== 【新增】参观服务 扩展组件 ==========
import VisitMap from '../views/visit/Map.vue'
import VisitGuide from '../views/visit/Guide.vue'
import VisitRule from '../views/visit/Rule.vue'
import VisitHelp from '../views/visit/Help.vue'

// ========== 【新增】陈列展览 扩展组件 ==========
import ExhibitExchange from '../views/exhibit/Exchange.vue'
import ExhibitDigital from '../views/exhibit/Digital.vue'

// ========== 【新增】典藏文保 扩展组件 ==========
import ColBronze from '../views/collection/Bronze.vue'
import ColPaint from '../views/collection/Paint.vue'
import ColCalligraphy from '../views/collection/Calligraphy.vue'

// ========== 【新增】社会教育 组件 ==========
import EduActivity from '../views/education/Activity.vue'
import EduVolunteer from '../views/education/Volunteer.vue'
import EduYouth from '../views/education/Youth.vue'

// ========== 【新增】学术动态 扩展组件 ==========
import AcademicJournal from '../views/academic/Journal.vue'
import AcademicPaper from '../views/academic/Paper.vue'
import PaperDetail from '../views/academic/PaperDetail.vue' // 论文详情页组件

const routes = [
  { path: '/', name: '首页', component: Home },
  { path: '/about', name: '关于我们', component: About },

  // 参观指南（原有 + 新增扩展）
  { path: '/visit', name: '参观指南', component: Visit },
  { path: '/visit/time', name: '开放时间', component: VisitTime },
  { path: '/visit/reserve', name: '预约服务', component: VisitReserve },
  { path: '/visit/traffic', name: '交通指引', component: VisitTraffic },
  { path: '/visit/map', name: '院区地图', component: VisitMap },
  { path: '/visit/guide', name: '导览服务', component: VisitGuide },
  { path: '/visit/rule', name: '参观须知', component: VisitRule },
  { path: '/visit/help', name: '便民服务', component: VisitHelp },

  // 常设展览（原有）
  { path: '/permanent', name: '常设展览', component: ExhibitPermanent },
  { path: '/permanent/intro', name: '展厅介绍', component: PerIntro },
  { path: '/permanent/exhibit', name: '精品展品', component: PerExhibit },

  // 临时展览（原有 + 新增）
  { path: '/temporary', name: '临时展览', component: ExhibitTemporary },
  { path: '/temporary/now', name: '当前展览', component: TemNow },
  { path: '/temporary/history', name: '往期回顾', component: TemHistory },
  { path: '/exhibit/exchange', name: '交流展览', component: ExhibitExchange },
  { path: '/exhibit/digital', name: '数字展馆', component: ExhibitDigital },

  // 新闻动态（原有）
  { path: '/news', name: '新闻动态', component: NewsPage },
  { path: '/news/detail', name: '新闻详情', component: NewsDetail },

  // 藏品鉴赏（原有 + 新增分类）
  { path: '/collection', name: '藏品鉴赏', component: CollectionPage },
  { path: '/collection/porcelain', name: '陶瓷器', component: ColPorcelain },
  { path: '/collection/jade', name: '玉器', component: ColJade },
  { path: '/collection/bronze', name: '铜器金银器', component: ColBronze },
  { path: '/collection/paint', name: '绘画', component: ColPaint },
  { path: '/collection/calligraphy', name: '书法', component: ColCalligraphy },

  // 学术研究（原有 + 新增）
  { path: '/research', name: '学术研究', component: ResearchPage },
  { path: '/academic/journal', name: '文博期刊', component: AcademicJournal },
  { path: '/academic/paper', name: '研究成果', component: AcademicPaper },
  { path: '/academic/paper/:id', name: '论文详情', component: PaperDetail }, // 论文详情页路由

  // 展览预告（原有）
  { path: '/events', name: '展览预告', component: EventList },
  { path: '/events/detail', name: '展览详情', component: EventDetail },

  // 文创中心（原有）
  { path: '/cultural', name: '文创中心', component: Cultural },

  // 走进博物院【全新一级】
  { path: '/museum/overview', name: '博物院概况', component: MuseumOverview },
  { path: '/museum/organize', name: '机构设置', component: MuseumOrganize },
  { path: '/museum/leader', name: '领导介绍', component: MuseumLeader },
  { path: '/museum/party', name: '党建阵地', component: MuseumParty },

  // 社会教育【全新一级】
  { path: '/education/activity', name: '教育活动', component: EduActivity },
  { path: '/education/volunteer', name: '志愿者招募', component: EduVolunteer },
  { path: '/education/youth', name: '青少年活动', component: EduYouth },

  // 其他原有路由
  { path: '/pay', name: '订单支付', component: Pay },
  { path: '/contact', name: '联系我们', component: Contact }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router