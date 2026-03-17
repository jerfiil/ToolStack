"use client"

import SHA512 from "crypto-js/sha512"
import { HashTool } from "../tool-ui"

export const toolMeta = {
  title: "SHA512 Encrypt/Decrypt",
}

export default function Sha512EncryptDecryptComponent() {
  return (
    <HashTool
      title="SHA512 Encrypt/Decrypt"
      description="SHA512는 복호화가 불가능합니다. Decrypt 탭에서는 해시 비교(Verify)로 동작합니다."
      hashLabel="SHA512"
      hashFn={(input) => SHA512(input).toString()}
    />
  )
}

