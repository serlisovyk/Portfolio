import Link from 'next/link'
import { ProjectActionsProps } from '../../types'

export default function ProjectActions({ demo, repository }: ProjectActionsProps) {
  return (
    <div className="mt-6 flex items-center gap-3">
      <Link
        href={repository}
        target="_blank"
        rel="noopener noreferrer"
        className="border-outline-strong theme-transition inline-flex items-center gap-2 rounded-md border px-4 py-2 font-medium hover:opacity-70"
      >
        GitHub
      </Link>

      <Link
        href={demo}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-primary rounded-md px-4 py-2 text-white transition duration-300 hover:opacity-90"
      >
        Demo
      </Link>
    </div>
  )
}
