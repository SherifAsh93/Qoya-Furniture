#!/usr/bin/env bash
set -euo pipefail

COOKIE='SID=g.a000_AhNZ7IPsMALj-AwHnjgau4eZD6HMX42ljimJLpCuqMJwiqiKAntKIKvFMJX2yI8UuTkSAACgYKAaMSARcSFQHGX2Mixf8pX1m6GtHXFhOWh-hovBoVAUF8yKqYahLrn36dnnn6pV6MCzzE0076; APISID=x0-HKS2v0hKtOMK2/AVojZXP5q1Jn2ZPKO; SAPISID=K1ZC6GN5Hng4herT/A6SlngZw_gg3Qc1KF; __Secure-1PAPISID=K1ZC6GN5Hng4herT/A6SlngZw_gg3Qc1KF; __Secure-3PAPISID=K1ZC6GN5Hng4herT/A6SlngZw_gg3Qc1KF; OTZ=8696953_56_56__56_; SIDCC=AKEyXzU9l97Wh_oUT6SMsv8TXVcOedO7GhSq5vdfhj7OtO7Q8tycflO-nD5uNzO-6JhpYBOIVkI'

OUT_MAR="public/images/mar25"
OUT_SEP="public/images/sep25"
mkdir -p "$OUT_MAR" "$OUT_SEP"

dl() {
  local id="$1" dest="$2" size="${3:-w1200}"
  if [ -f "$dest" ]; then
    echo "  skip: $dest"
    return
  fi
  curl -sL -b "$COOKIE" \
    "https://drive.google.com/thumbnail?id=${id}&sz=${size}" \
    -o "$dest"
  local sz
  sz=$(stat -c%s "$dest" 2>/dev/null || echo 0)
  if [ "$sz" -lt 10000 ]; then
    echo "  WARN: $dest may be empty/error ($sz bytes)"
  else
    echo "  ok:   $dest ($sz bytes)"
  fi
}

echo "=== Downloading Mar25 images ==="
dl "12_9FvULUT2W9rMP95nwftCUdh7_Kenwb"  "$OUT_MAR/mar25-1.jpg"
dl "1IiDk_ZQ3_y8_MhVzL3XDUfeD2hbvZ9kc"  "$OUT_MAR/mar25-2.jpg"  w1920
dl "1NyI-fLVU9z-6RDa7RE2z54XqT4Ph1n9l"  "$OUT_MAR/mar25-3.jpg"
dl "1ed20kFr8FshLa8ihSwHYHpVZDx045dwz"   "$OUT_MAR/mar25-4.jpg"  w1920
dl "1LdznZAyFpW2j2CpinP8CFMvYAdODHKS0"  "$OUT_MAR/mar25-5.jpg"
dl "14t0uYQmGd68hYw8iiw6bKc9S5nLfp__J"  "$OUT_MAR/mar25-6.jpg"
dl "1Ues0eX7WjYUglGxLg4lndXgs_Q4bYsE_"  "$OUT_MAR/mar25-7.jpg"
dl "1unm1WRWhO8X9lz2EiBjc604RofpGsJNb"  "$OUT_MAR/mar25-8.jpg"
dl "1XAZmlJTOT31MpZLcTB5BirXb_USj0UHL"  "$OUT_MAR/mar25-9.jpg"
dl "1kb_9c4Jc2-6U62Kuj5oxH_72ZKvWrZ8L"  "$OUT_MAR/mar25-10.jpg"
dl "1we2y0lA3Bq96Dx-wEosNJFzYlkgS-v83"  "$OUT_MAR/mar25-11.jpg"
dl "1Db7RalsBUQ8KY7HCGbc9pAiDAlAzFwqc"  "$OUT_MAR/mar25-12.jpg"
dl "1-mrnhWRmugjmZs-S3HKPOtWaDogj23PP"  "$OUT_MAR/mar25-13.jpg"
dl "1rSAhQ7tdndrvB-PNLGV97XizLBzEsb34"  "$OUT_MAR/mar25-14.jpg"
dl "1nNR1aDjb35j6fJzIpWx5zPHuMUTRMlXu"  "$OUT_MAR/mar25-15.jpg"
dl "1uaMeFjOTkHJUP7fsE5E62IKBs8nKDrZm"  "$OUT_MAR/mar25-16.jpg"
dl "1mlaixImRK_ZjVu787g1uW065kJJGsTMM"  "$OUT_MAR/mar25-17.jpg"
dl "1UtQNYJCCs6sqQ5xt1_g_POMB-UjVb0sf"  "$OUT_MAR/mar25-18.jpg"
dl "181Po92l_h9Mk19Soq7aksJMTUaLrs2Od"  "$OUT_MAR/mar25-19.jpg"
dl "16gOr3ofsJDd7VXHxvpsBoKD5-mSg_Z1_"  "$OUT_MAR/mar25-20.jpg"
dl "1OG-4oIMaURJ0QUvzR6ov13dJvr8vRoec"  "$OUT_MAR/mar25-21.jpg"  w1920
dl "1TESfPiozq2C8DxaYMVSZT6jmsbx4zVwT"  "$OUT_MAR/mar25-22.jpg"
dl "1z9PDCB8HUPGdcRPEoi6iIwgXnopSitpd"  "$OUT_MAR/mar25-23.jpg"
dl "1_UsGqkugHDQeb0TehHxsg2MVVyP67grm"  "$OUT_MAR/mar25-24.jpg"
dl "1pptJw9i84y0o5F9NRpIkd73Q8cMnrbYd"  "$OUT_MAR/mar25-25.jpg"
dl "1fuJi0ROw3UTm0bil3kUjVvVEJ2czcQdH"  "$OUT_MAR/mar25-26.jpg"  w1920
dl "1LG6a26s-tkgEc_oHvOC8zwWgASd3nrru"  "$OUT_MAR/mar25-27.jpg"
dl "18ZxbR64ujRn0p1i_tyPjJ3PsBkeeW-3_"  "$OUT_MAR/mar25-28.jpg"
dl "1mhcZxoev-nt0oCp7xMIIANwgscdUps1B"  "$OUT_MAR/mar25-29.jpg"
dl "1mhbPatz_4jsb2is9EufTcWO34AQhxEgo"  "$OUT_MAR/mar25-30.jpg"
dl "13XYs4Y0Uk-7r1KyHc7ThJF3JNBPX51ce"  "$OUT_MAR/mar25-31.jpg"  w1920
dl "1401MQBjOHJBYDX-YKG7faCvs5zBr7iKK"  "$OUT_MAR/mar25-32.jpg"
dl "1Jhz0o5hkkf_s3Bz0hgixUkc2f2TlYUPH"  "$OUT_MAR/mar25-33.jpg"
dl "1fjWjf2dFFS6hOIkxcSYW9kEuNMUcB2o9"  "$OUT_MAR/mar25-34.jpg"
dl "1KOFt9c4wu1BVF61ZSkw7eswu9_KrfYYG"  "$OUT_MAR/mar25-35.jpg"
dl "1xFaZsMAexwKfij_eK_hkpcALxc4hzaqK"  "$OUT_MAR/mar25-36.jpg"
dl "1KZBrmqEDC9mhj1WS75CEOuY7JDOXN-pC"  "$OUT_MAR/mar25-37.jpg"
dl "1Z_k1LkwBJHnyDS03oGg497Ul912YaSfJ"  "$OUT_MAR/mar25-38.jpg"
dl "1vlqrcXRHywthuvDk4OCFJcqKfeBp03K9"  "$OUT_MAR/mar25-39.jpg"

echo "=== Downloading Sep/Oct25 images ==="
dl "16NkTX1-WTqQV812YkYBWX1oq_Uz9z7oe"  "$OUT_SEP/sep25-2.jpg"   w1920
dl "14R5dJRk4-duJLl-cAuQbG8g1l-TRFXXz"  "$OUT_SEP/sep25-3.jpg"
dl "1MNF8y0c-iHmmv3PueXzOqbGsSQ8X2Iut"  "$OUT_SEP/sep25-4.jpg"
dl "1oI93F73RPHMKmf7XpN4ZbytsPHujTdQz"  "$OUT_SEP/sep25-5.jpg"
dl "1BfjCH8RlM5TH2dLvB3Ggw-MfcvoIXiCC"  "$OUT_SEP/sep25-6.jpg"
dl "1X_z9mL5IalugWDhas9Z8O673oRSaVpB-"  "$OUT_SEP/sep25-7.jpg"
dl "1r2ACv04w-Lq7cO6BO01fusG7i2c6gKYB"  "$OUT_SEP/sep25-8.jpg"
dl "1hV3xEEW167ltNhKi_F6UVrt0Mr1OL5d4"  "$OUT_SEP/sep25-9.jpg"
dl "1hcHG_o0DF7Qjs0HfrP5SDQZ7R2zrC-45"  "$OUT_SEP/sep25-10.jpg"
dl "1j3yhVBBlLAjhKy0OJlcrslO0CG2d-BmW"  "$OUT_SEP/sep25-11.jpg"
dl "1qGz5F_QWHLH-kXZ6vQkeex7B81e7eCJ0"  "$OUT_SEP/sep25-12.jpg"
dl "1XbtAohFnReyw9hO3S6DsMmT1WlN4CS-N"  "$OUT_SEP/sep25-13.jpg"
dl "1k_Km_gzPyPOS32lWQ-ZJJPBQAsh8vFmO"  "$OUT_SEP/sep25-14.jpg"
dl "1PdLZsC-8j5_HSAOoqF8p_bjxuOoZbYxb"  "$OUT_SEP/sep25-15.jpg"
dl "1TS3-FXLklDPSOH6z_pQCkPJyYGVJU1hs"  "$OUT_SEP/sep25-16.jpg"
dl "1j9wgzkEIut5ntenD-03uWXN9TH5V29VP"  "$OUT_SEP/sep25-17.jpg"
dl "16Vu6Gp91ooXLwwO8-tEzsKOkx1ss_WgD"  "$OUT_SEP/sep25-19.jpg"
dl "1bPb_x0YazX-66NHjwXDZnWpupeBtziDn"  "$OUT_SEP/sep25-20.jpg"
dl "1CoTFswxDVYjkX8TZjzz1IKHX0jL2A459"  "$OUT_SEP/sep25-21.jpg"
dl "12r492ZVZHLwhpFDmcoBR-UuYJFG2y1Yp"  "$OUT_SEP/sep25-22.jpg"
dl "1og4CRBW4iZ7rUYQX86w5WUm0hSykqHn8"  "$OUT_SEP/sep25-23.jpg"
dl "1yeQTK3jQyjbjuhYC2iA54tw1wiAQZfJy"  "$OUT_SEP/sep25-24.jpg"
dl "17cvRKplsO8O92A2x1UWPaYh399eD-kja"  "$OUT_SEP/sep25-25.jpg"
dl "1Ucz7qe8MuwZ5FIdRZxi-GIZ8g2i1ZkxW"  "$OUT_SEP/sep25-26.jpg"
dl "1QMZY4c8MjfEBhJwdZhVE5EuFCFAWmCiP"  "$OUT_SEP/sep25-27.jpg"
dl "1jbZqFU4KjrLysgtagPMm-0D-DjXBzdCY"  "$OUT_SEP/sep25-28.jpg"
dl "1LqFD-XTScCyCztJE7e9tMejx4dCm0vlR"  "$OUT_SEP/sep25-29.jpg"
dl "1YMrb3ITxEeMV2wD5QAqpThE4A9b_tDdn"  "$OUT_SEP/sep25-30.jpg"
dl "1MJvCIkiYlzmjj93DmDhAyUE5m1wWa8TB"  "$OUT_SEP/sep25-31.jpg"
dl "1RsZnYm0c4x7O8kgOXPk0V1INitkNKXkL"  "$OUT_SEP/sep25-32.jpg"
dl "1hBSbiToXb7qr3m6XyLBz4Rsm1BLAoV3e"  "$OUT_SEP/sep25-33.jpg"
dl "1me_BYDAs_VXV1WSdJ_zgecaFg6T5ySv-"  "$OUT_SEP/sep25-34.jpg"
dl "1ybLH67z1kZtRuyCSjHZ3Infcz9K6Je1g"  "$OUT_SEP/sep25-35.jpg"
dl "1WzYoZNb_3N3XmZtrD1aBkB3eEX53weHQ"  "$OUT_SEP/sep25-36.jpg"
dl "1Xg5izi1YQRCc5ZNYfjFyjD_i1Fbvi-yW"  "$OUT_SEP/sep25-37.jpg"
dl "1I_BUet3ys4Il5qLiJZCCvDLr0190w0jJ"  "$OUT_SEP/sep25-38.jpg"
dl "1Ccqcyv0FH0ZBQ7qmCR9SfagjsqX57rBU"  "$OUT_SEP/sep25-39.jpg"
dl "1yrfrIzRL4AEuu683fitbc53driiFDlJs"   "$OUT_SEP/sep25-40.jpg"
dl "1zxH9yK7RImEQhRt_fSpQpJVvEowoJkI2"  "$OUT_SEP/sep25-41.jpg"
dl "1KdzRB7m-hiT9H8ZbJ7_uJyEqkfPRRXw5"  "$OUT_SEP/sep25-42.jpg"
dl "1pibr9kthtVS2Oh14GR4tqZ26AhkGRTY3"  "$OUT_SEP/sep25-43.jpg"
dl "1L6xqKHwYZdTIDmJa5b7n8JNMz3VSEflZ"  "$OUT_SEP/sep25-44.jpg"
dl "1JoItbxmipEu_piB_k3cp9I8GlU9dvV6f"  "$OUT_SEP/sep25-45.jpg"
dl "1v6Y8vpYaV5VMoOkru2IURFyCMGtV-YG_"  "$OUT_SEP/sep25-48.jpg"
dl "1qdXugQA-lAKCim9ZiDBYFgXhOedp4mVj"  "$OUT_SEP/sep25-49.jpg"
dl "1flTYGijTgcjVsR3AWPIdfjZNLeeu8pGK"  "$OUT_SEP/sep25-50.jpg"
dl "1DIMR9JUkVte5GO3qQIpdYmvEuUkNnFl5"  "$OUT_SEP/sep25-51.jpg"
dl "1BvEyoK5ne5fJ1S-B4Khl8n3gzJkWsoah"  "$OUT_SEP/oct25-2.jpg"   w1920
dl "1kFQuKidlKq-6Bj8zcJ2JiBOG7V-GNhBf"  "$OUT_SEP/oct25-1.jpg"

echo "=== Done ==="
echo "Mar25: $(ls $OUT_MAR | wc -l) files, $(du -sh $OUT_MAR | cut -f1)"
echo "Sep25: $(ls $OUT_SEP | wc -l) files, $(du -sh $OUT_SEP | cut -f1)"
