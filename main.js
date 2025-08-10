const GITHUB_USER = "ogiansouza"; // ex.: "ogiansouza"

async function loadGithubProfile(username) {
    const avatarEl = document.getElementById("profile-avatar");
    const nameEl = document.getElementById("profile-name");
    const userEl = document.getElementById("profile-username");
    const reposEl = document.getElementById("repos");
    const followersEl = document.getElementById("followers");
    const followingEl = document.getElementById("following");
    const linkEl = document.getElementById("profile-link");


    nameEl.textContent = "Carregando…";
    userEl.textContent = "@...";
    reposEl.textContent = "—";
    followersEl.textContent = "—";
    followingEl.textContent = "—";
    linkEl.href = "#";
    avatarEl.src = "https://via.placeholder.com/180x180";

    try {
        const res = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
            headers: {
                "Accept": "application/vnd.github+json"
            }
        });

        if (!res.ok) {

            let msg = `Erro ao buscar usuário (${res.status})`;
            if (res.status === 404) msg = "Usuário não encontrado (404).";
            if (res.status === 403) msg = "Limite de requisições atingido (403). Tente novamente em alguns minutos.";
            throw new Error(msg);
        }

        const data = await res.json();

        avatarEl.src = data.avatar_url || "https://via.placeholder.com/180x180";
        avatarEl.alt = `Avatar de ${data.login ?? username}`;

        nameEl.textContent = data.name || data.login || username;
        userEl.textContent = `@${data.login || username}`;

        reposEl.textContent = formatNumber(data.public_repos ?? 0);
        followersEl.textContent = formatNumber(data.followers ?? 0);
        followingEl.textContent = formatNumber(data.following ?? 0);

        linkEl.href = data.html_url || `https://github.com/${username}`;
        linkEl.setAttribute("aria-label", `Abrir perfil de ${data.login || username} no GitHub`);

    } catch (err) {
        console.error(err);
        nameEl.textContent = "Não foi possível carregar os dados";
        userEl.textContent = `@${username}`;
        reposEl.textContent = "0";
        followersEl.textContent = "0";
        followingEl.textContent = "0";
        linkEl.href = `https://github.com/${username}`;
    }
}

function formatNumber(n) {
    if (typeof n !== "number") return n;
    if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(".0", "") + "M";
    if (n >= 1_000) return (n / 1_000).toFixed(1).replace(".0", "") + "k";
    return String(n);
}

loadGithubProfile(GITHUB_USER);
