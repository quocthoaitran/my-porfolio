/** Fixed, flowing mesh-gradient background: five layered blobs on 10–12s loops. */
export function AuroraField() {
  return (
    <>
      <div className="aurora-field" aria-hidden="true">
        <div className="aurora-blob blob-1" />
        <div className="aurora-blob blob-2" />
        <div className="aurora-blob blob-3" />
        <div className="aurora-blob blob-4" />
        <div className="aurora-blob blob-5" />
      </div>
      <div className="noise" aria-hidden="true" />
    </>
  )
}
