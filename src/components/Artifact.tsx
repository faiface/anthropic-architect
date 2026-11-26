/**
 * An exhibit the question is about: a trace, config file, eval table, ADR, SLA…
 * The v1.1 exam guide describes items as reading such an artifact and choosing the fix.
 */
export interface ArtifactData {
  kind: 'trace' | 'config' | 'log' | 'adr' | 'sla' | 'eval' | 'diagram' | 'code' | 'table' | 'doc'
  title: string
  /** Plain text, shown monospaced exactly as written. */
  body: string
}

const LABEL: Record<ArtifactData['kind'], string> = {
  trace: 'Trace',
  config: 'Config',
  log: 'Log',
  adr: 'ADR',
  sla: 'SLA',
  eval: 'Eval results',
  diagram: 'Architecture',
  code: 'Code',
  table: 'Table',
  doc: 'Document',
}

export function Artifact({ artifact }: { artifact: ArtifactData }) {
  return (
    <figure className="artifact">
      <figcaption>
        <span className="artifact-kind">{LABEL[artifact.kind] ?? artifact.kind}</span>
        <span className="artifact-title">{artifact.title}</span>
      </figcaption>
      <pre>{artifact.body.replace(/^\n+|\s+$/g, '')}</pre>
    </figure>
  )
}
