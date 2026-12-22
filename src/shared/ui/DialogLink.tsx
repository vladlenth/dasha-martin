import { Link, useLocation, useSearchParams, type LinkProps } from 'react-router'
import { RollingText } from './RollingText'

export function DialogLink(props: LinkProps) {
  const { state, hash } = useLocation()
  const [params] = useSearchParams()
  const inDialog = params.has('project') || params.has('view')
  const hasOpener = !inDialog || Boolean(state?.hasOpener)

  const portfolio =
    params.has('portfolio') ||
    params.has('project') ||
    state?.portfolio ||
    Boolean(hash && hash !== '#contacts')
  return (
    <Link aria-haspopup="dialog" state={{ hasOpener, portfolio }} replace={inDialog} {...props} />
  )
}

export function ActionLink({ children, ...props }: LinkProps & { children: string }) {
  return (
    <DialogLink
      className="flex min-h-14 w-full items-center justify-center rounded-full bg-ink px-6 text-[14px] tracking-[1px] text-paper transition-colors duration-300 hover:bg-accent focus-visible:outline-accent"
      {...props}
    >
      <RollingText>{children}</RollingText>
    </DialogLink>
  )
}
