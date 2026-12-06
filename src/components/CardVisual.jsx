import { Icon } from '../icons'

const cardPhotos = {
  'code-interface': '/images/editorial-workspace.jpg',
  dashboard: '/images/card-photos/dashboard.jpg',
  'design-studio': '/images/card-photos/design.jpg',
  'server-rack': '/images/card-photos/servers.jpg',
  'network-map': '/images/card-photos/collaboration.jpg',
  workflow: '/images/card-photos/team.jpg',
  commerce: '/images/card-photos/dashboard.jpg',
  'cloud-system': '/images/card-photos/servers.jpg',
  'people-team': '/images/card-photos/collaboration.jpg',
  property: '/images/card-photos/dashboard.jpg',
}

const brandLogos = {
  AppWindow: 'react',
  Globe: 'html5',
  PenTool: 'figma',
  Server: 'spring',
  Network: 'kubernetes',
  Compass: 'azure',
  ClipboardList: 'githubactions',
  Wrench: 'docker',
  LayoutDashboard: 'microsoftsqlserver',
  Building2: 'azure',
  Code2: 'javascript',
  Rocket: 'react',
  Home: 'mongodb',
  BriefcaseBusiness: 'githubactions',
  ShoppingCart: 'javascript',
  Plug: 'postman',
  Workflow: 'githubactions',
  Cloud: 'azure',
  MonitorSmartphone: 'figma',
  Database: 'postgresql',
  ChartNoAxesCombined: 'microsoftsqlserver',
  MessagesSquare: 'postman',
  TrendingUp: 'azure',
  LifeBuoy: 'docker',
  Briefcase: 'githubactions',
  Users: 'figma',
}

export default function CardVisual({ image, icon }) {
  const photo = cardPhotos[image]
  const logo = brandLogos[icon]
  return (
    <div className="card-visual" aria-hidden="true">
      <img className="card-visual-photo" src={photo} alt="" loading="lazy" decoding="async" />
      <span className="card-visual-logo">
        {logo ? (
          <span className="card-visual-mark">
            <img className="coin-face coin-front" src={`/images/logos/${logo}.svg`} alt="" loading="lazy" decoding="async" />
            <img className="coin-face coin-back" src={`/images/logos/${logo}.svg`} alt="" loading="lazy" decoding="async" />
          </span>
        ) : <Icon name={icon} size={24} />}
      </span>
    </div>
  )
}
