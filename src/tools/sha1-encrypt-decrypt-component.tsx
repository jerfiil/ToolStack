"use client"

import SHA1 from "crypto-js/sha1"
import { HashTool } from "../tool-ui"

export const toolMeta = {
  title: "SHA1 Encrypt/Decrypt",
}

export default function Sha1EncryptDecryptComponent() {
  return (
    <HashTool
      title="SHA1 Encrypt/Decrypt"
      description="SHA1은 복호화가 불가능합니다. Decrypt 탭에서는 해시 비교(Verify)로 동작합니다."
      hashLabel="SHA1"
      hashFn={(input) => SHA1(input).toString()}
    />
  )
}

