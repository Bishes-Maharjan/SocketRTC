# Thin wrapper so Render can build LibreTranslate from this repo.
# The upstream image already ships the entrypoint and the Argos models.
FROM libretranslate/libretranslate:latest

ENV LT_DISABLE_WEB_UI=true \
    LT_UPDATE_MODELS=false \
    LT_USE_SSL=false

EXPOSE 5000
