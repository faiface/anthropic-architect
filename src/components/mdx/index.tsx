import { Callout, ExamTip, KeyTakeaways } from './Callout'
import { Deep } from './Deep'
import { Tabs } from './Tabs'
import { Steps, Step } from './Steps'
import { Trace, Turn } from './Trace'
import { Compare, Option } from './Compare'
import { Terms, Term } from './Term'
import { Quiz, QuizSet } from './Quiz'
import { Diagram } from './Diagram'
import { Pre } from './Pre'

/** Everything available inside lesson MDX without imports. */
export const mdxComponents = {
  pre: Pre,
  table: (p: any) => (
    <div className="table-wrap">
      <table {...p} />
    </div>
  ),
  Callout,
  ExamTip,
  KeyTakeaways,
  Deep,
  Tabs,
  Steps,
  Step,
  Trace,
  Turn,
  Compare,
  Option,
  Terms,
  Term,
  Quiz,
  QuizSet,
  Diagram,
}
