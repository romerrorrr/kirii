cd salida && rm -rf .git && git init -q -b fotos-tmp-salida && git add -A
git -c user.name=github-actions -c user.email=github-actions@users.noreply.github.com commit -qm "Candidatas temporales"
git push -qf "https://x-access-token:${GH}@github.com/${GITHUB_REPOSITORY}" fotos-tmp-salida
