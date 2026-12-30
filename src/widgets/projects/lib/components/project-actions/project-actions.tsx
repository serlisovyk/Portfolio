import { ButtonLink } from '@/shared/ui/button'
import { ProjectActionsProps } from '../../types'

export default function ProjectActions({ demo, repository }: ProjectActionsProps) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      <ButtonLink variant="outline" size="sm" href={repository}>
        GitHub
      </ButtonLink>

      <ButtonLink size="sm" href={demo}>
        Demo
      </ButtonLink>
    </div>
  )
}
