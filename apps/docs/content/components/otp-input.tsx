import {
  OTPInputDemo,
  OTPInputMaskedDemo,
} from "@/components/examples/otp-input-demos"
import { defineComponentDoc } from "../component-doc-types"

export default defineComponentDoc({
  slug: "otp-input",
  title: "OTP input",
  description:
    "基于 Base UI OTP Field 的一次性验证码输入：按 length 生成等宽字符槽，支持粘贴、自动前进、校验类型和完成回调。",
  group: "Overlays",
  examples: [
    {
      id: "basic",
      title: "Verification code",
      description:
        "不传 children 时会按 length 自动渲染槽位；受控值配合 onValueComplete 可以知道何时填满。",
      render: <OTPInputDemo />,
      code: `const [value, setValue] = React.useState("")

<Label htmlFor="verification-code">Verification code</Label>
<OTPInput
  id="verification-code"
  length={6}
  value={value}
  onValueChange={setValue}
  onValueComplete={(code) => verify(code)}
/>`,
    },
    {
      id: "masked",
      title: "Masked alphanumeric code",
      description:
        "validationType=\"alphanumeric\" 接受字母和数字，mask 将每个槽显示为密码字符。",
      render: <OTPInputMaskedDemo />,
      code: `<Label htmlFor="recovery-code">Recovery code</Label>
<OTPInput
  id="recovery-code"
  length={6}
  validationType="alphanumeric"
  mask
/>`,
    },
    {
      id: "custom-slots",
      title: "Custom slots with separator",
      description:
        "需要分组时显式传入 OTPInputSlot 和 OTPInputSeparator；只有第一个槽位从 label 取名称，后续槽位要提供 aria-label。",
      code: `<OTPInput id="pin" length={6}>
  <OTPInputSlot />
  <OTPInputSlot aria-label="Character 2 of 6" />
  <OTPInputSlot aria-label="Character 3 of 6" />
  <OTPInputSeparator />
  <OTPInputSlot aria-label="Character 4 of 6" />
  <OTPInputSlot aria-label="Character 5 of 6" />
  <OTPInputSlot aria-label="Character 6 of 6" />
</OTPInput>`,
    },
  ],
  anatomy: `<Label htmlFor="otp">Verification code</Label>
<OTPInput id="otp" length={6}>
  <OTPInputSlot />
  <OTPInputSlot aria-label="Character 2 of 6" />
  ...
</OTPInput>`,
  props: [
    {
      part: "OTPInput",
      props: [
        {
          name: "length",
          type: "number",
          description: "必填。验证码字符槽数量。",
        },
        {
          name: "value / defaultValue",
          type: "string",
          description: "受控值或非受控初始值。",
        },
        {
          name: "onValueChange",
          type: "(value, eventDetails) => void",
          description: "值变化时触发；reason 为 input-change、input-clear、input-paste 或 keyboard。",
        },
        {
          name: "onValueComplete",
          type: "(value, eventDetails) => void",
          description: "填满所有槽位或粘贴完整验证码时触发。",
        },
        {
          name: "onValueInvalid",
          type: "(value, eventDetails) => void",
          description: "输入了被 validationType 或 normalizeValue 拒绝的字符时触发。",
        },
        {
          name: "validationType",
          type: '"numeric" | "alphanumeric"',
          default: '"numeric"',
          description: "允许的字符类型。",
        },
        {
          name: "mask",
          type: "boolean",
          default: "false",
          description: "把槽位显示为密码掩码。",
        },
        {
          name: "normalizeValue",
          type: "(value: string) => string",
          description: "过滤后、按 length 截断前运行的规范化函数，需要幂等。",
        },
        {
          name: "autoSubmit",
          type: "boolean",
          default: "false",
          description: "填满时提交所属表单。",
        },
        {
          name: "id / name / form / autoComplete",
          type: "string",
          description: "第一个槽位使用的 id 与表单集成属性；后续槽位 id 由 id 派生。",
        },
        {
          name: "disabled / readOnly / required",
          type: "boolean",
          default: "false",
          description: "禁用、只读和必填状态。",
        },
        {
          name: "children",
          type: "ReactNode",
          description: "可选；不传时按 length 自动生成 OTPInputSlot。",
        },
      ],
    },
    {
      part: "OTPInputSlot",
      props: [
        {
          name: "aria-label",
          type: "string",
          description: "第 2 个及之后的槽位必须提供，例如 Character 2 of 6。",
        },
        {
          name: "type",
          type: "string",
          description: "透传给原生 input；mask 时由根节点控制为 password。",
        },
        {
          name: "className",
          type: "string",
          description: "布局类；尺寸、边框、焦点环由组件控制。",
        },
      ],
    },
    {
      part: "OTPInputSeparator",
      props: [
        {
          name: "orientation",
          type: '"horizontal" | "vertical"',
          default: '"vertical"',
          description: "分隔线方向；组件内用于字符槽之间的细线。",
        },
      ],
    },
  ],
  keys: [
    { keys: "数字 / 字母键", action: "填入当前槽位并自动跳到下一个" },
    { keys: "Backspace", action: "清空当前槽位，必要时回到上一个槽位" },
    { keys: "Delete", action: "清空当前槽位" },
    { keys: "ArrowLeft / ArrowRight", action: "在槽位之间移动" },
    { keys: "Home / ArrowUp", action: "跳到第一个槽位" },
    { keys: "End / ArrowDown", action: "跳到最后一个槽位" },
    { keys: "⌘V / Ctrl+V", action: "粘贴并从当前槽位开始填充" },
  ],
  stylingHooks: [
    { name: 'data-slot="otp-input"', description: "根节点，带 data-component=\"otp-input\" 和 role=\"group\"。" },
    { name: 'data-slot="otp-input-slot"', description: "单个字符槽位。" },
    { name: "data-filled", description: "槽位已有字符。" },
    { name: "aria-invalid", description: "校验失败时的 destructive 状态。" },
    { name: 'data-slot="otp-input-separator"', description: "槽位之间的分隔线。" },
  ],
  classNameContract: [
    {
      part: "OTPInput",
      accepts: "width, max-width, gap, layout",
      guidance: "默认是 flex row + gap-1.5；用 max-w-* 限制整组宽度。",
    },
    {
      part: "OTPInputSlot",
      accepts: "size, width, height, layout",
      guidance: "默认 size-9；不要覆盖颜色、圆角和焦点环。",
    },
    {
      part: "OTPInputSeparator",
      accepts: "margin, height, width",
      guidance: "只调整间距和尺寸。",
    },
  ],
  accessibility: [
    "用 label 的 htmlFor 指向 OTPInput 的 id；Base UI 会自动把 label 关联到根 role=\"group\" 和第一个槽位。",
    "自动生成槽位时，后续槽位带 Character N of M 的 aria-label；手写槽位时也需要自己补上。",
    "不要在第一个槽位上单独传 aria-label，Base UI 会优先使用 label 并在开发环境警告。",
    "根节点支持 aria-describedby 关联说明文字；错误状态用 aria-invalid。",
  ],
  gotchas: [
    "第一个槽位的 id 等于根 id，后续槽位 id 为 id-2、id-3；表单 label 必须指向根 id。",
    "受控模式下必须仅在 onValueChange 中更新 value，否则输入会立刻被旧值覆盖。",
    "normalizeValue 会被多次调用，必须幂等，不要在其中做副作用。",
    "mask 只影响显示，不要把它当作敏感信息的唯一保护。",
  ],
  patterns: [
    {
      title: "Complete callback",
      description: "填满后自动校验；校验失败时清空或保留让用户重试。",
      code: `<OTPInput
  id="code"
  length={6}
  onValueComplete={(code) => {
    verifyCode(code).catch(() => setError("Invalid code"))
  }}
  aria-describedby="code-description"
/>`,
    },
    {
      title: "Grouped code",
      description: "6 位验证码拆成两组 3 位时，用 OTPInputSeparator 作为视觉分隔。",
      code: `<OTPInput id="code" length={6}>
  <OTPInputSlot />
  <OTPInputSlot aria-label="Character 2 of 6" />
  <OTPInputSlot aria-label="Character 3 of 6" />
  <OTPInputSeparator />
  <OTPInputSlot aria-label="Character 4 of 6" />
  <OTPInputSlot aria-label="Character 5 of 6" />
  <OTPInputSlot aria-label="Character 6 of 6" />
</OTPInput>`,
    },
  ],
})
