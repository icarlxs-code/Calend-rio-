# Pacote Android (TWA) — como foi gerado e como assinar de novo

## O que existe

| Item | Valor |
|---|---|
| Package name | `br.com.meulembra.app` |
| Versão | versionName `2.58.6`, versionCode `1` |
| minSdk / targetSdk | 24 / 36 |
| Gerador | Bubblewrap CLI 1.28.1 (`twa-manifest.json` nesta pasta) |
| Keystore (chave de upload) | `lembra-upload.keystore`, alias `lembra`, RSA 2048, validade de 10.000 dias |
| SHA-256 do certificado | `E0:9D:8C:A0:71:11:0A:85:3B:32:33:A5:F5:CC:43:77:C9:7A:5E:04:BE:6E:64:03:B0:DE:5C:C0:05:A4:60:CA` |

**O keystore e a senha não estão no repositório**, e nunca devem entrar nele (o `.gitignore` bloqueia `*.keystore`, `*.jks` e `assinatura-play/`). Eles foram entregues ao dono como arquivo, fora do git. Guarde os dois juntos em um lugar seguro (gerenciador de senhas ou pendrive guardado). Se o keystore se perder depois de o app estar na Play com o **Play App Signing** ligado, dá para pedir a troca da chave de upload ao suporte da Play; sem o Play App Signing, a perda é definitiva.

## Gerar e assinar uma nova versão

Pré-requisitos: Node 18+, JDK 17 ou 21 e Android SDK (command-line tools + build-tools 36). O Bubblewrap instala o que faltar.

```bash
npm i -g @bubblewrap/cli
mkdir lembra-twa && cd lembra-twa
cp <repo>/loja/google-play/twa-manifest.json .
# no twa-manifest.json: ajustar signingKey.path para onde o keystore está,
# subir appVersionCode (2, 3, …) e appVersionName (ex.: 2.59.0)
bubblewrap update --skipVersionUpgrade
# a senha é lida do arquivo, sem aparecer no terminal nem no histórico
export BUBBLEWRAP_KEYSTORE_PASSWORD="$(cat /caminho/seguro/senha.txt)"
export BUBBLEWRAP_KEY_PASSWORD="$BUBBLEWRAP_KEYSTORE_PASSWORD"
bubblewrap build --skipPwaValidation
unset BUBBLEWRAP_KEYSTORE_PASSWORD BUBBLEWRAP_KEY_PASSWORD
```

Saída: `app-release-bundle.aab` (enviar à Play) e `app-release-signed.apk` (para instalar direto num celular de teste).

Conferir a assinatura: `jarsigner -verify app-release-bundle.aab` deve responder `jar verified.`

## Digital Asset Links

O arquivo `/.well-known/assetlinks.json` do site liga o domínio ao app. Hoje ele traz a impressão digital da chave de upload acima. Quando o app for enviado à Play com o Play App Signing, a Play assina com outra chave: copie a SHA-256 em Play Console → Integridade do app → Certificado da chave de assinatura do app e **acrescente** ao array `sha256_cert_fingerprints` (deixe as duas).
