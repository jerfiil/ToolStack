"use client"

import SHA384 from "crypto-js/sha384"
import { HashTool } from "../tool-ui"

export const toolMeta = {
  title: "SHA384 Encrypt/Decrypt",
}

export default function Sha384EncryptDecryptComponent() {
  return (
    <HashTool
      title="SHA384 Encrypt/Decrypt"
      description="SHA384는 복호화가 불가능합니다. Decrypt 탭에서는 해시 비교(Verify)로 동작합니다."
      hashLabel="SHA384"
      hashFn={(input) => SHA384(input).toString()}
    />
  )
}

