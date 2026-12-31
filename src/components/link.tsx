import type { JSX } from '@solidjs/web'
import { Show } from 'solid-js'

const styles = {
  base: 'border-b border-elevate outline-none text-default',
  focus: 'ring-primary ring-offset-2 ring-offset-surface focus-visible:ring-1',
}

export const Link = (props: JSX.AnchorHTMLAttributes<HTMLAnchorElement>) => {
  return (
    <Show
      when={String(props.href ?? '').startsWith('/')}
      fallback={
        <a class={[styles.base, styles.focus]} href={props.href} target="_blank" rel="noopener noreferrer" {...props}>
          {props.children}
        </a>
      }
    >
      <a href={props.href} data-astro-prefetch="viewport" {...props} class={[props.class, styles.base, styles.focus]}>
        {props.children}
      </a>
    </Show>
  )
}
