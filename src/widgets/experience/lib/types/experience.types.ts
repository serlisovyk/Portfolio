export interface Job {
  id: string
  company: string
  link: string
  mark: string
  role: string
  technologies: readonly string[]
  stats: readonly string[]
  topics: readonly JobTopic[]
}

export interface JobTopic {
  id: string
  points: readonly string[]
}

export interface JobProps {
  job: Job
}

export interface JobRailProps {
  mark: string
}

export interface JobStatProps {
  jobId: string
  stat: string
}

export interface JobTopicProps {
  jobId: string
  topic: JobTopic
}
