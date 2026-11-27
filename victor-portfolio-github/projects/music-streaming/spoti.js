document.addEventListener('DOMContentLoaded', () => {
    const artistsData = [
        { name: 'Henrique & Juliano', image: 'images/artista-henrique-juliano.jpg' },
        { name: 'Zé Neto & Cristiano', image: 'images/artista-ze-neto.jpg' },
        { name: 'Jorge & Mateus', image: 'images/artista-jorge-mateus.jpg' },
        { name: 'Gusttavo Lima', image: 'images/artista-gustavo-limma.jpg' },
        { name: 'Luan Santana', image: 'images/artista-luan-santana.jpg' },
        { name: 'Matheus & Kauan', image: 'images/artista-matheus-kauan.jpg' }
    ];

    const albumsData = [
        { name: 'Manifesto Musical', artist: 'Henrique & Juliano', image: 'images/album-ceu-explica.jpg' },
        { name: 'Escolhas', artist: 'Zé Neto & Cristiano', image: 'images/album-escandalo.jpg' },
        { name: 'É Simples Assim', artist: 'Jorge & Mateus', image: 'images/album-racionais.jpg' },
        { name: 'Buteco', artist: 'Gusttavo Lima', image: 'images/album-caju.jpg' },
        { name: 'Luan City', artist: 'Luan Santana', image: 'images/album-hit-me.jpg' },
        { name: 'Praiou', artist: 'Matheus & Kauan', image: 'images/album-white-noise.jpg' }
    ];

    const artistGrid = document.querySelector('.artists-grid');
    const albumGrid = document.querySelector('.albums-grid');
    const searchInput = document.querySelector('#searchInput');

    function createImage(image, name, icon) {
        return `
            <img src="${image}" alt="${name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div class="image-placeholder" style="display:none">
                <i class="fa-solid ${icon}"></i>
            </div>
        `;
    }

    function showCards(search = '') {
        artistGrid.innerHTML = '';
        albumGrid.innerHTML = '';

        const term = search.toLowerCase().trim();
        const filteredArtists = artistsData.filter(artist => artist.name.toLowerCase().includes(term));
        const filteredAlbums = albumsData.filter(album =>
            album.name.toLowerCase().includes(term) || album.artist.toLowerCase().includes(term)
        );

        filteredArtists.forEach(artist => {
            const artistCard = document.createElement('div');
            artistCard.classList.add('artist-card');
            artistCard.innerHTML = `
                ${createImage(artist.image, artist.name, 'fa-user')}
                <h3>${artist.name}</h3>
                <p>Artista</p>
            `;
            artistGrid.appendChild(artistCard);
        });

        filteredAlbums.forEach(album => {
            const albumCard = document.createElement('div');
            albumCard.classList.add('album-card');
            albumCard.innerHTML = `
                ${createImage(album.image, album.name, 'fa-music')}
                <h3>${album.name}</h3>
                <p>${album.artist}</p>
            `;
            albumGrid.appendChild(albumCard);
        });
    }

    searchInput.addEventListener('input', event => {
        showCards(event.target.value);
    });

    showCards();
});
