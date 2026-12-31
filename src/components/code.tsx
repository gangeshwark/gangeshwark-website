import type { JSX } from '@solidjs/web'
import { Show } from 'solid-js'

export const Code = (props: JSX.HTMLAttributes<HTMLElement>) => {
  return (
    <Show
      when={String(props.class ?? '').includes('language-')}
      fallback={
        <code {...props} class="bg-element rounded px-1 py-1">
          {props.children}
        </code>
      }
    >
      <div class="group relative">
        <button class="copy-code bg-elevate absolute top-2 right-2 z-10 hidden rounded-sm px-2 py-1 text-xs font-medium group-hover:block">
          Copy
        </button>

        <code
          {...props}
          class="border-elevate bg-neutral my-7 grid overflow-x-scroll rounded border p-5 pr-6 text-sm leading-normal font-medium"
        >
          {props.children}
        </code>
      </div>
    </Show>
  )
}
