"use client"

import MD5 from "crypto-js/md5"
import { HashTool } from "../tool-ui"

export const toolMeta = {
  title: "MD5 Encrypt/Decrypt",
}

export default function Md5EncryptDecryptComponent() {
  return (
    <HashTool
      title="MD5 Encrypt/Decrypt"
      description="MD5는 복호화가 불가능합니다. Decrypt 탭에서는 해시 비교(Verify)로 동작합니다."
      hashLabel="MD5"
      hashFn={(input) => MD5(input).toString()}
    />
  )
}

