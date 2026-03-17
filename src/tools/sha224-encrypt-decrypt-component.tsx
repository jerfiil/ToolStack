"use client"

import SHA224 from "crypto-js/sha224"
import { HashTool } from "../tool-ui"

export const toolMeta = {
  title: "SHA224 Encrypt/Decrypt",
}

export default function Sha224EncryptDecryptComponent() {
  return (
    <HashTool
      title="SHA224 Encrypt/Decrypt"
      description="SHA224는 복호화가 불가능합니다. Decrypt 탭에서는 해시 비교(Verify)로 동작합니다."
      hashLabel="SHA224"
      hashFn={(input) => SHA224(input).toString()}
    />
  )
}

