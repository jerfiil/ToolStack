"use client"

import SHA256 from "crypto-js/sha256"
import { HashTool } from "../tool-ui"

export const toolMeta = {
  title: "SHA256 Encrypt/Decrypt",
}

export default function Sha256EncryptDecryptComponent() {
  return (
    <HashTool
      title="SHA256 Encrypt/Decrypt"
      description="SHA256은 복호화가 불가능합니다. Decrypt 탭에서는 해시 비교(Verify)로 동작합니다."
      hashLabel="SHA256"
      hashFn={(input) => SHA256(input).toString()}
    />
  )
}

