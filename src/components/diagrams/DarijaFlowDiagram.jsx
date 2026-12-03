import S from './Diagram.module.css'

const c = (...k) => k.map(x => S[x]).join(' ')

export default function DarijaFlowDiagram() {
  return (
    <div className={S.diagram}>
      <div className={S.row}>
        <div className={S.rowLabel}>
          <span className={S.num}>1</span>
          <span className={S.name}>Type or speak</span>
        </div>
        <div className={S.body}>
          <div className={S.flow}>
            <span className={S.chip}>English, Hindi or Darija text</span>
            <span className={S.arrow}>→</span>
            <span className={S.chip}>Mic input where supported</span>
          </div>
          <p className={S.note}>Browser speech-to-text, tuned around <strong>iOS Safari's quirks</strong> (it ties the mic to system dictation and won't reliably stop itself).</p>
        </div>
      </div>

      <div className={S.row}>
        <div className={S.rowLabel}>
          <span className={S.num}>2</span>
          <span className={S.name}>Server-side proxy</span>
        </div>
        <div className={S.body}>
          <div className={S.flow}>
            <span className={S.chip}>POST /api/translate (passphrase + rate limit)</span>
            <span className={S.arrow}>→</span>
            <span className={c('chip', 'chipGood')}>gpt-4o-mini, prompted for Darija register</span>
          </div>
          <p className={S.note}>The API key never reaches the browser. A passphrase header and a per-IP cap bound the cost of a leaked link.</p>
        </div>
      </div>

      <div className={S.row}>
        <div className={S.rowLabel}>
          <span className={S.num}>3</span>
          <span className={S.name}>Checked against MSA drift</span>
        </div>
        <div className={S.body}>
          <div className={S.flow}>
            <span className={S.chip}>24-case eval set, two models, an LLM judge</span>
            <span className={S.arrow}>→</span>
            <span className={c('chip', 'chipGood')}>Flags Modern Standard Arabic creeping into Darija output</span>
          </div>
          <p className={S.note}>Caught the prompt defaulting to MSA "kam" instead of Darija "bshal/chhal" for "how much" — fixed in the prompt, not patched in the UI.</p>
        </div>
      </div>

      <div className={S.row}>
        <div className={S.rowLabel}>
          <span className={S.num}>4</span>
          <span className={S.name}>Result, spoken and kept</span>
        </div>
        <div className={S.body}>
          <div className={S.flow}>
            <span className={S.chip}>Latin + Arabic script shown together</span>
            <span className={S.arrow}>→</span>
            <span className={S.chip}>Pronounce (Web Speech API)</span>
            <span className={S.arrow}>→</span>
            <span className={c('chip', 'chipGood')}>Saved to this device only (localStorage)</span>
          </div>
        </div>
      </div>

      <p className={S.caption}>Vanilla JS · Vercel serverless function · OpenAI gpt-4o-mini · no account, no shared history</p>
    </div>
  )
}
