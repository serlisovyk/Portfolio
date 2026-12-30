'use client'

import { FiMenu } from 'react-icons/fi'
import { Button } from '@/shared/ui'
import { HEADER_MENU_ID } from '../../constants'
import type { HeaderMenuProps } from '../../types'
import { closeOnLink, closeOnTabOut } from '../../utils'

export default function HeaderMenu({ label, children }: HeaderMenuProps) {
  return (
    <>
      <Button
        variant="outline"
        size="icon"
        popoverTarget={HEADER_MENU_ID}
        aria-label={label}
        className="menu:hidden"
      >
        <FiMenu size={22} aria-hidden />
      </Button>

      <div
        id={HEADER_MENU_ID}
        popover="auto"
        onClick={closeOnLink}
        onBlur={closeOnTabOut}
        className="bg-background text-foreground border-outline menu:hidden top-header max-h-below-header inset-x-0 m-0 w-full max-w-none border-0 border-b"
      >
        <div className="page-container flex flex-col gap-4 py-4">{children}</div>
      </div>
    </>
  )
}
