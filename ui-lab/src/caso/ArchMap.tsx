import { useRef, type ReactNode, type RefObject } from 'react'
import { useReducedMotion } from 'motion/react'
import { KeyRound, Smartphone, Wrench, Building2 } from 'lucide-react'
import { AnimatedBeam } from '@/components/ui/animated-beam'
import { useLang } from '@/lib/i18n'
import { ARCH } from './content'

/* DWG. 01 · Cómo viaja un pedido.
   Diagrama redibujado sobre papel de dibujo; los haces (Magic UI · animated-beam) muestran el recorrido.
   `focus` viene de la decisión activa: resalta los nodos que la explican y atenúa el resto. */

type NodeId = 'client' | 'provider' | 'staff' | 'gateway' | 'services' | 'rds' | 's3' | 'secrets' | 'region'

const FOCUS: Record<string, NodeId[]> = {
  door: ['client', 'provider', 'staff', 'gateway', 'services', 'rds'],
  iam: ['services', 'region', 's3', 'rds'],
  secrets: ['secrets', 'services'],
  region: ['services', 'region'],
}

function Node({
  r, id, focus, title, sub, icon, className = '',
}: {
  r: RefObject<HTMLDivElement | null>
  id: NodeId
  focus: string | null
  title: string
  sub?: string
  icon?: ReactNode
  className?: string
}) {
  const on = !focus || FOCUS[focus]?.includes(id)
  return (
    <div ref={r} className={`am-node ${className} ${on ? '' : 'dim'} ${focus && on ? 'lit' : ''}`} data-node={id}>
      {icon && <span className="am-ic" aria-hidden="true">{icon}</span>}
      <span className="am-t">{title}</span>
      {sub && <span className="am-s">{sub}</span>}
    </div>
  )
}

export function ArchMap({ focus }: { focus: string | null }) {
  const { lang } = useLang()
  const reduce = useReducedMotion()
  const N = ARCH.nodes
  const box = useRef<HTMLDivElement>(null)
  const client = useRef<HTMLDivElement>(null)
  const provider = useRef<HTMLDivElement>(null)
  const staff = useRef<HTMLDivElement>(null)
  const gateway = useRef<HTMLDivElement>(null)
  const services = useRef<HTMLDivElement>(null)
  const rds = useRef<HTMLDivElement>(null)
  const s3 = useRef<HTMLDivElement>(null)
  const secrets = useRef<HTMLDivElement>(null)
  const region = useRef<HTMLDivElement>(null)

  const ink = '#1f2520'
  const beam = (from: RefObject<HTMLDivElement | null>, to: RefObject<HTMLDivElement | null>, opts: { delay?: number; reverse?: boolean; red?: boolean; curvature?: number; ids: NodeId[] }) => {
    const on = !focus || opts.ids.every((i) => FOCUS[focus]?.includes(i))
    return (
      <AnimatedBeam
        containerRef={box}
        fromRef={from}
        toRef={to}
        curvature={opts.curvature ?? 0}
        reverse={opts.reverse}
        delay={opts.delay ?? 0}
        duration={4.5}
        pathColor={opts.red ? '#a8322a' : ink}
        pathWidth={1.6}
        pathOpacity={on ? 0.42 : 0.1}
        gradientStartColor={reduce || !on ? 'transparent' : opts.red ? '#a8322a' : '#a8322a'}
        gradientStopColor={reduce || !on ? 'transparent' : opts.red ? '#e0a33a' : '#1f2520'}
        className={opts.red ? 'am-beam red' : 'am-beam'}
      />
    )
  }

  return (
    <div className="am" ref={box} role="img" aria-label={lang === 'en'
      ? 'Customer, provider and staff apps go through one gateway to seven services on ECS Fargate, each with its own IAM role. The services use one RDS instance with a database per service, S3 for files, and Secrets Manager with STS. Only document and face checks go to a second region.'
      : 'Las apps de clientes, prestadores y staff pasan por una puerta de entrada hacia siete servicios en ECS Fargate, cada uno con su rol de IAM. Los servicios usan una instancia de RDS con una base por servicio, S3 para archivos y Secrets Manager con STS. Solo las verificaciones de documento y rostro van a una segunda región.'}>
      <div className="am-col am-apps">
        <Node r={client} id="client" focus={focus} title={N.client[lang]} icon={<Smartphone size={15} />} />
        <Node r={provider} id="provider" focus={focus} title={N.provider[lang]} icon={<Smartphone size={15} />} />
        <Node r={staff} id="staff" focus={focus} title={N.staff[lang]} icon={<Building2 size={15} />} />
      </div>

      <div className="am-col am-mid">
        <Node r={gateway} id="gateway" focus={focus} className="gate" title={N.gateway[lang]} sub={N.gatewaySub[lang]} />
      </div>

      <div className="am-col am-svc">
        <div ref={services} className={`am-node svc ${!focus || FOCUS[focus]?.includes('services') ? '' : 'dim'} ${focus && FOCUS[focus]?.includes('services') ? 'lit' : ''}`} data-node="services">
          <span className="am-t">{N.services[lang]}</span>
          <span className="am-tiles" aria-hidden="true">
            {Array.from({ length: 7 }, (_, i) => (
              <span key={i} className={`tile ${i === 6 ? 'doc' : ''}`}>
                <KeyRound size={11} className={focus === 'iam' ? 'key on' : 'key'} />
              </span>
            ))}
          </span>
          <span className="am-s">{N.servicesSub[lang]}</span>
        </div>
        <Node r={region} id="region" focus={focus} className="region" title={N.region[lang]} sub={N.regionSub[lang]} />
      </div>

      <div className="am-col am-data">
        <Node r={rds} id="rds" focus={focus} title={N.rds[lang]} sub={N.rdsSub[lang]} />
        <Node r={s3} id="s3" focus={focus} title={N.s3[lang]} sub={N.s3Sub[lang]} />
        <Node r={secrets} id="secrets" focus={focus} title={N.secrets[lang]} sub={N.secretsSub[lang]} icon={<KeyRound size={15} />} />
      </div>

      <p className="am-tf"><Wrench size={13} aria-hidden="true" /> {N.tf[lang]}</p>

      {beam(client, gateway, { ids: ['client', 'gateway'], curvature: 18 })}
      {beam(provider, gateway, { ids: ['provider', 'gateway'], delay: 0.4 })}
      {beam(staff, gateway, { ids: ['staff', 'gateway'], delay: 0.8, curvature: -18 })}
      {beam(gateway, services, { ids: ['gateway', 'services'], delay: 1.2 })}
      {beam(services, rds, { ids: ['services', 'rds'], delay: 1.8, curvature: 14 })}
      {beam(services, s3, { ids: ['services', 's3'], delay: 2.1 })}
      {beam(secrets, services, { ids: ['secrets', 'services'], delay: 2.4, curvature: -14 })}
      {beam(services, region, { ids: ['services', 'region'], delay: 2.8, red: true })}
    </div>
  )
}
