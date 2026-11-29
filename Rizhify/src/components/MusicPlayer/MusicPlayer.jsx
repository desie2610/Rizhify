import { useEffect, useMemo, useRef, useState } from 'react'
import { registerSW } from 'virtual:pwa-register'
import * as S from './MusicPlayer.styled.js'
import { loadMusicLibrary, saveMusicLibrary } from './musicStorage.js'
import appNews, { CURRENT_APP_VERSION } from './appNews.js'

const NEWS_READ_KEY = 'ryzhify-news-last-read'
const latestNewsId = appNews[0]?.id ?? ''
const createId = () => `${Date.now()}-${Math.random().toString(36).slice(2)}`

const formatTime = (time) => {
  if (!Number.isFinite(time)) return '0:00'
  const minutes = Math.floor(time / 60)
  const seconds = Math.floor(time % 60).toString().padStart(2, '0')
  return `${minutes}:${seconds}`
}

const formatTrackCount = (count) => {
  const lastTwoDigits = count % 100
  const lastDigit = count % 10
  const word = lastTwoDigits >= 11 && lastTwoDigits <= 14
    ? 'треков'
    : lastDigit === 1
      ? 'трек'
      : lastDigit >= 2 && lastDigit <= 4
        ? 'трека'
        : 'треков'

  return `${count} ${word}`
}

const splitTrackName = (name) => {
  const match = name.match(/^(.+?)\s+(?:-|–|—)\s+(.+)$/)
  return match
    ? { artist: match[1].trim(), title: match[2].trim() }
    : { artist: name, title: name }
}

const getTrackArtist = (track) => {
  if (track.artist?.trim()) return track.artist.trim()
  return splitTrackName(track.title).artist
}

const getTrackTitle = (track) => splitTrackName(track.title).title

const Icon = ({ name, size = 20 }) => {
  const paths = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-7h6v7" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></>,
    news: <><path d="M5 4h14v16H5z" /><path d="M8 8h8M8 12h8M8 16h5" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    library: <><path d="M4 4v16M9 4v16M14 5v14M19 6v12" /></>,
    folder: <><path d="M3 6a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="M3 9h18" /></>,
    play: <path d="m8 5 12 7-12 7z" fill="currentColor" stroke="none" />,
    pause: <><path d="M8 5v14M16 5v14" /></>,
    next: <><path d="m5 5 10 7-10 7z" fill="currentColor" stroke="none" /><path d="M19 5v14" /></>,
    previous: <><path d="m19 5-10 7 10 7z" fill="currentColor" stroke="none" /><path d="M5 5v14" /></>,
    shuffle: <><path d="m18 14 4 4-4 4M18 2l4 4-4 4" /><path d="M2 18h2.5a6 6 0 0 0 4.2-1.7L17 8M2 6h2.5a6 6 0 0 1 4.2 1.7l1.2 1.2M14 16.5l1.2 1.2a6 6 0 0 0 4.2 1.7H22M14 7.5l1.2-1.2A6 6 0 0 1 19.5 4H22" /></>,
    repeat: <><path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3" /></>,
    volume: <><path d="M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /></>,
    more: <><circle cx="5" cy="12" r="1" fill="currentColor" /><circle cx="12" cy="12" r="1" fill="currentColor" /><circle cx="19" cy="12" r="1" fill="currentColor" /></>,
    music: <><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    trash: <><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" /><path d="M10 11v5M14 11v5" /></>,
    install: <><path d="M12 3v12M7 10l5 5 5-5" /><path d="M5 19h14" /></>,
    image: <><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><path d="m21 15-5-5L5 21" /></>,
  }

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  )
}

function MusicPlayer() {
  const [tracks, setTracks] = useState([])
  const [playlists, setPlaylists] = useState([])
  const [hasUnreadNews, setHasUnreadNews] = useState(() => {
    if (!latestNewsId) return false

    try {
      return window.localStorage.getItem(NEWS_READ_KEY) !== latestNewsId
    } catch (error) {
      console.error('Unable to read news state:', error)
      return true
    }
  })
  const [activeView, setActiveViewState] = useState('all')
  const [currentTrackId, setCurrentTrackId] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isShuffle, setIsShuffle] = useState(false)
  const [isRepeat, setIsRepeat] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [volume, setVolume] = useState(0.8)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [playlistModalOpen, setPlaylistModalOpen] = useState(false)
  const [playlistName, setPlaylistName] = useState('')
  const [playlistCover, setPlaylistCover] = useState('')
  const [pendingTrack, setPendingTrack] = useState(null)
  const [contextMenu, setContextMenu] = useState(null)
  const [confirmAction, setConfirmAction] = useState(null)
  const [feedback, setFeedback] = useState('')
  const [playbackError, setPlaybackError] = useState('')
  const [storageReady, setStorageReady] = useState(false)
  const [storageError, setStorageError] = useState('')
  const [isOnline, setIsOnline] = useState(navigator.onLine)
  const [installPrompt, setInstallPrompt] = useState(null)
  const [pwaError, setPwaError] = useState('')
  const audioRef = useRef(null)
  const fileInputRef = useRef(null)
  const folderInputRef = useRef(null)
  const nameInputRef = useRef(null)
  const tracksRef = useRef(tracks)

  const currentTrack = tracks.find((track) => track.id === currentTrackId) ?? null
  const activePlaylist = playlists.find((playlist) => playlist.id === activeView)
  const visibleTracks = useMemo(() => {
    if (activeView === 'news') return []

    const playlistTracks = activePlaylist
      ? tracks.filter((track) => activePlaylist.trackIds.includes(track.id))
      : tracks
    const normalizedQuery = searchQuery.trim().toLocaleLowerCase()

    return normalizedQuery
      ? playlistTracks.filter((track) => (
          getTrackTitle(track).toLocaleLowerCase().includes(normalizedQuery)
          || getTrackArtist(track).toLocaleLowerCase().includes(normalizedQuery)
        ))
      : playlistTracks
  }, [activePlaylist, activeView, searchQuery, tracks])

  useEffect(() => {
    tracksRef.current = tracks
  }, [tracks])

  useEffect(() => {
    const pendingAudios = []
    const tracksWithoutDuration = tracks.filter((track) => (
      !Number.isFinite(track.duration) || track.duration <= 0
    ))

    tracksWithoutDuration.forEach((track) => {
      if (!track.url) return

      const audio = document.createElement('audio')
      audio.preload = 'metadata'

      const cleanUp = () => {
        audio.removeAttribute('src')
        audio.load()
      }

      audio.onloadedmetadata = () => {
        const duration = audio.duration
        if (Number.isFinite(duration) && duration > 0) {
          setTracks((existingTracks) => existingTracks.map((item) => (
            item.id === track.id ? { ...item, duration } : item
          )))
        }
        cleanUp()
      }

      audio.onerror = cleanUp
      audio.src = track.url
      pendingAudios.push(audio)
    })

    return () => {
      pendingAudios.forEach((audio) => {
        audio.onloadedmetadata = null
        audio.onerror = null
        audio.removeAttribute('src')
        audio.load()
      })
    }
  }, [tracks])

  useEffect(() => {
    let cancelled = false

    const restoreLibrary = async () => {
      try {
        const library = await loadMusicLibrary()
        if (cancelled) return

        const restoredTracks = library.tracks.map((track) => ({
          ...track,
          url: URL.createObjectURL(track.blob),
        }))
        setTracks(restoredTracks)
        setPlaylists(library.playlists)
        setStorageError('')
        setStorageReady(true)
      } catch (error) {
        console.error('Unable to restore the local music library:', error)
        if (!cancelled) {
          setStorageError('Не удалось загрузить библиотеку из локального хранилища.')
        }
      }
    }

    restoreLibrary()
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (!storageReady) return undefined
    let current = true

    saveMusicLibrary(tracks, playlists).then(() => {
      if (current) setStorageError('')
    }).catch((error) => {
      console.error('Unable to save the local music library:', error)
      if (current) {
        setStorageError('Не удалось сохранить библиотеку. Проверьте свободное место и настройки браузера.')
      }
    })

    return () => {
      current = false
    }
  }, [playlists, storageReady, tracks])

  useEffect(() => () => {
    tracksRef.current.forEach((track) => URL.revokeObjectURL(track.url))
  }, [])

  useEffect(() => {
    if (!playlistModalOpen) return
    nameInputRef.current?.focus()
  }, [playlistModalOpen])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !currentTrack) return

    if (isPlaying) {
      audio.play().then(() => setPlaybackError('')).catch(() => {
        setIsPlaying(false)
        setPlaybackError('Не удалось воспроизвести этот файл.')
      })
    } else {
      audio.pause()
    }
  }, [currentTrack, isPlaying])

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume
  }, [volume])

  useEffect(() => {
    if (!feedback) return undefined
    const timeout = window.setTimeout(() => setFeedback(''), 2600)
    return () => window.clearTimeout(timeout)
  }, [feedback])

  useEffect(() => {
    const updateOnlineStatus = () => setIsOnline(navigator.onLine)
    window.addEventListener('online', updateOnlineStatus)
    window.addEventListener('offline', updateOnlineStatus)
    return () => {
      window.removeEventListener('online', updateOnlineStatus)
      window.removeEventListener('offline', updateOnlineStatus)
    }
  }, [])

  useEffect(() => {
    const handleInstallPrompt = (event) => {
      event.preventDefault()
      setInstallPrompt(event)
    }
    const handleAppInstalled = () => {
      setInstallPrompt(null)
      setFeedback('Приложение установлено')
    }

    window.addEventListener('beforeinstallprompt', handleInstallPrompt)
    window.addEventListener('appinstalled', handleAppInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', handleInstallPrompt)
      window.removeEventListener('appinstalled', handleAppInstalled)
    }
  }, [])

  useEffect(() => {
    registerSW({
      immediate: true,
      onOfflineReady: () => setFeedback('Приложение готово к работе офлайн'),
      onRegisterError: (error) => {
        console.error('Unable to register the offline app:', error)
        setPwaError('Не удалось включить офлайн-режим. Проверьте подключение и перезагрузите страницу.')
      },
    })
  }, [])

  const addFiles = (fileList, source = 'files') => {
    const selectedFiles = Array.from(fileList)
    if (!selectedFiles.length) return

    const audioFiles = selectedFiles.filter((file) => (
      file.name.toLocaleLowerCase().endsWith('.mp3')
      || file.type === 'audio/mpeg'
      || file.type === 'audio/mp3'
    ))
    if (!audioFiles.length) {
      setFeedback(source === 'folder' ? 'В выбранной папке MP3-файлы не найдены.' : 'Выберите аудиофайл в формате MP3.')
      return
    }

    const newTracks = audioFiles.map((file) => {
      const title = file.name.replace(/\.mp3$/i, '').replace(/[_]+/g, ' ')
      const trackName = splitTrackName(title)

      return {
        id: createId(),
        title: trackName.title,
        artist: trackName.artist,
        fileName: file.name,
        blob: file,
        url: URL.createObjectURL(file),
        duration: 0,
      }
    })
    setTracks((existingTracks) => [...existingTracks, ...newTracks])
    navigateToView('all')
    setFeedback(source === 'folder'
      ? `Найдено MP3-файлов: ${newTracks.length}`
      : `Добавлено треков: ${newTracks.length}`)
  }

  const openMusicFolder = () => {
    const directoryInput = document.createElement('input')
    if ('webkitdirectory' in directoryInput) {
      folderInputRef.current?.click()
    } else {
      setFeedback('Выберите MP3-файлы: сканирование папок не поддерживается этим браузером.')
      fileInputRef.current?.click()
    }
  }

  const openPlaylistModal = (track = null) => {
    setPendingTrack(track)
    setPlaylistName('')
    setPlaylistCover('')
    setContextMenu(null)
    setPlaylistModalOpen(true)
  }

  const selectPlaylistCover = (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setFeedback('Выберите изображение для обложки.')
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPlaylistCover(reader.result)
      } else {
        setFeedback('Не удалось прочитать изображение.')
      }
    }
    reader.onerror = () => {
      console.error('Unable to read the playlist cover:', reader.error)
      setFeedback('Не удалось загрузить фото обложки.')
    }
    reader.readAsDataURL(file)
  }

  const createPlaylist = (event) => {
    event.preventDefault()
    const name = playlistName.trim()
    if (!name) return

    const playlist = {
      id: createId(),
      name,
      trackIds: pendingTrack ? [pendingTrack.id] : [],
      cover: playlistCover || undefined,
    }
    setPlaylists((existingPlaylists) => [...existingPlaylists, playlist])
    navigateToView(playlist.id)
    setPlaylistModalOpen(false)
    setPendingTrack(null)
    setPlaylistCover('')
    setFeedback(pendingTrack ? `Трек добавлен в «${name}»` : `Плейлист «${name}» создан`)
  }

  const addTrackToPlaylist = (playlist, track) => {
    setPlaylists((existingPlaylists) => existingPlaylists.map((item) => (
      item.id === playlist.id && !item.trackIds.includes(track.id)
        ? { ...item, trackIds: [...item.trackIds, track.id] }
        : item
    )))
    setContextMenu(null)
    setFeedback(`Добавлено в «${playlist.name}»`)
  }

  const playTrack = (track) => {
    setPlaybackError('')
    setCurrentTime(0)
    setCurrentTrackId(track.id)
    setIsPlaying(true)
  }

  const playTrackAtOffset = (offset) => {
    if (!visibleTracks.length) return
    const currentIndex = visibleTracks.findIndex((track) => track.id === currentTrackId)
    const nextIndex = currentIndex < 0
      ? 0
      : (currentIndex + offset + visibleTracks.length) % visibleTracks.length
    playTrack(visibleTracks[nextIndex])
  }

  const handleEnded = () => {
    if (isRepeat && audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play().catch(() => {
        setIsPlaying(false)
        setPlaybackError('Не удалось повторить воспроизведение.')
      })
      return
    }

    if (isShuffle && visibleTracks.length > 1) {
      const otherTracks = visibleTracks.filter((track) => track.id !== currentTrackId)
      playTrack(otherTracks[Math.floor(Math.random() * otherTracks.length)])
      return
    }

    const currentIndex = visibleTracks.findIndex((track) => track.id === currentTrackId)
    if (currentIndex >= 0 && currentIndex < visibleTracks.length - 1) {
      playTrack(visibleTracks[currentIndex + 1])
    } else {
      setIsPlaying(false)
    }
  }

  const handleTrackContextMenu = (event, track) => {
    event.preventDefault()
    setContextMenu({
      type: 'track',
      track,
      x: Math.min(event.clientX, window.innerWidth - 250),
      y: Math.min(event.clientY, window.innerHeight - 350),
    })
  }

  const handlePlaylistContextMenu = (event, playlist) => {
    event.preventDefault()
    setContextMenu({
      type: 'playlist',
      playlist,
      x: Math.min(event.clientX, window.innerWidth - 250),
      y: Math.min(event.clientY, window.innerHeight - 150),
    })
  }

  const handleContextAdd = (playlist, track) => {
    if (playlist.trackIds.includes(track.id)) {
      setFeedback(`Трек уже есть в «${playlist.name}»`)
      setContextMenu(null)
      return
    }
    addTrackToPlaylist(playlist, track)
  }

  const requestTrackDelete = (track) => {
    setContextMenu(null)
    setConfirmAction({ type: 'track', item: track })
  }

  const requestPlaylistDelete = (playlist) => {
    setContextMenu(null)
    setConfirmAction({ type: 'playlist', item: playlist })
  }

  const removeTrackFromPlaylist = (playlist, track) => {
    setPlaylists((existingPlaylists) => existingPlaylists.map((item) => (
      item.id === playlist.id
        ? { ...item, trackIds: item.trackIds.filter((trackId) => trackId !== track.id) }
        : item
    )))
    setContextMenu(null)
    setFeedback(`Трек удалён из «${playlist.name}»`)
  }

  const confirmDelete = () => {
    if (!confirmAction) return

    if (confirmAction.type === 'playlist') {
      const playlist = confirmAction.item
      setPlaylists((existingPlaylists) => existingPlaylists.filter((item) => item.id !== playlist.id))
      if (activeView === playlist.id) navigateToView('all')
      setFeedback(`Плейлист «${playlist.name}» удалён`)
    } else {
      const track = confirmAction.item
      if (currentTrackId === track.id) {
        audioRef.current?.pause()
        audioRef.current?.removeAttribute('src')
        audioRef.current?.load()
        setCurrentTrackId(null)
        setIsPlaying(false)
        setCurrentTime(0)
      }
      URL.revokeObjectURL(track.url)
      setTracks((existingTracks) => existingTracks.filter((item) => item.id !== track.id))
      setPlaylists((existingPlaylists) => existingPlaylists.map((playlist) => ({
        ...playlist,
        trackIds: playlist.trackIds.filter((trackId) => trackId !== track.id),
      })))
      setFeedback(`Трек «${getTrackTitle(track)}» удалён из медиатеки`)
    }

    setConfirmAction(null)
  }

  const updateTrackDuration = (trackId, duration) => {
    setTracks((existingTracks) => existingTracks.map((track) => (
      track.id === trackId ? { ...track, duration } : track
    )))
  }

  const isNewsView = activeView === 'news'
  const title = activePlaylist ? activePlaylist.name : isNewsView ? 'Новости приложения' : 'Все треки'
  const trackDuration = currentTrack?.duration || 0
  const progressPercent = trackDuration > 0
    ? Math.min(100, (currentTime / trackDuration) * 100)
    : 0
  const volumePercent = volume * 100

  const installApp = async () => {
    if (!installPrompt) return

    try {
      await installPrompt.prompt()
      const { outcome } = await installPrompt.userChoice
      if (outcome === 'accepted') setFeedback('Приложение устанавливается')
      setInstallPrompt(null)
    } catch (error) {
      console.error('Unable to start app installation:', error)
      setPwaError('Не удалось запустить установку приложения.')
      setInstallPrompt(null)
    }
  }

  const navigateToView = (view) => {
    if (activeView === 'news' && view !== 'news' && hasUnreadNews && latestNewsId) {
      setHasUnreadNews(false)
      try {
        window.localStorage.setItem(NEWS_READ_KEY, latestNewsId)
      } catch (error) {
        console.error('Unable to save news state:', error)
        setFeedback('Новость отмечена прочитанной только до перезагрузки.')
      }
    }

    setActiveViewState(view)
  }

  const openNews = () => {
    navigateToView('news')
    setSearchOpen(false)
  }

  return (
    <>
      <S.GlobalStyle />
      <S.AppShell onClick={() => contextMenu && setContextMenu(null)}>
        <S.Sidebar>
          <S.Brand>
            <S.BrandMark><Icon name="music" size={22} /></S.BrandMark>
            <span>Ryzhify</span>
          </S.Brand>

          <S.Navigation aria-label="Основная навигация">
            <S.NavButton $active={activeView === 'all' && !searchOpen} onClick={() => { navigateToView('all'); setSearchOpen(false) }}>
              <Icon name="home" />Главная
            </S.NavButton>
            <S.NavButton
              $active={searchOpen}
              onClick={() => {
                if (activeView === 'news') navigateToView('all')
                setSearchOpen((open) => !open)
              }}
            >
              <Icon name="search" />Поиск
            </S.NavButton>
            <S.NavButton
              $active={isNewsView}
              onClick={openNews}
            >
              <Icon name="news" />Новости
            </S.NavButton>
          </S.Navigation>

          <S.PlaylistHeading>
            <span>Плейлисты</span>
            <S.PlaylistCreateButton
              aria-label="Создать плейлист"
              title="Создать плейлист"
              onClick={() => openPlaylistModal()}
            >
              <Icon name="plus" size={17} />
            </S.PlaylistCreateButton>
          </S.PlaylistHeading>
          <S.PlaylistList aria-label="Ваши плейлисты">
            <S.PlaylistItem $active={activeView === 'all'} onClick={() => navigateToView('all')}>
              <S.PlaylistCover $tone="all"><Icon name="music" size={17} /></S.PlaylistCover>
              <span><strong>Все треки</strong><small>{formatTrackCount(tracks.length)}</small></span>
            </S.PlaylistItem>
            {playlists.map((playlist, index) => (
              <S.PlaylistEntry key={playlist.id}>
                <S.PlaylistItem
                  $active={activeView === playlist.id}
                  onClick={() => navigateToView(playlist.id)}
                  onContextMenu={(event) => handlePlaylistContextMenu(event, playlist)}
                >
                  <S.PlaylistCover $tone={index % 4}>
                    {playlist.cover
                      ? <S.CoverImage src={playlist.cover} alt="" />
                      : <Icon name="music" size={17} />}
                  </S.PlaylistCover>
                  <span><strong>{playlist.name}</strong><small>{formatTrackCount(playlist.trackIds.length)}</small></span>
                </S.PlaylistItem>
                <S.PlaylistMore
                  aria-label={`Действия с плейлистом ${playlist.name}`}
                  title="Действия с плейлистом"
                  onClick={(event) => handlePlaylistContextMenu(event, playlist)}
                >
                  <Icon name="more" size={17} />
                </S.PlaylistMore>
              </S.PlaylistEntry>
            ))}
          </S.PlaylistList>

          <S.SidebarFooter>
            {storageError ? 'Локальное сохранение недоступно' : storageReady ? 'Сохраняется на этом устройстве' : 'Загрузка библиотеки…'}
          </S.SidebarFooter>
        </S.Sidebar>

        <S.MainColumn>
          <S.Topbar>
            <S.TopbarRight>
              <S.NetworkStatus
                $online={isOnline}
                role="status"
                aria-label={isOnline ? 'Подключение есть' : 'Нет подключения, доступен офлайн-режим'}
                title={isOnline ? 'Подключение есть' : 'Нет подключения, приложение работает офлайн'}
              >
                <span />
                {isOnline ? 'Онлайн' : 'Офлайн'}
              </S.NetworkStatus>
              {installPrompt && (
                <S.InstallButton aria-label="Установить приложение" onClick={installApp}>
                  <Icon name="install" size={16} /> Установить
                </S.InstallButton>
              )}
              <S.UploadButton aria-label="Найти MP3 в папке" onClick={openMusicFolder}>
                <Icon name="folder" size={17} /> Найти MP3
              </S.UploadButton>
            </S.TopbarRight>
          </S.Topbar>

          <S.Content>
            {feedback && <S.Toast role="status">{feedback}</S.Toast>}
            {playbackError && <S.ErrorMessage role="alert">{playbackError}</S.ErrorMessage>}
            {storageError && <S.PersistenceNotice role="alert">{storageError}</S.PersistenceNotice>}
            {pwaError && <S.PersistenceNotice role="alert">{pwaError}</S.PersistenceNotice>}

            {isNewsView ? (
              <S.NewsPage>
                <S.NewsHeader>
                  <span>Обновления</span>
                  <h1>Новости приложения</h1>
                  <p>Здесь собраны новости и изменения Ryzhify.</p>
                  <S.CurrentVersion>Текущая версия: v{CURRENT_APP_VERSION}</S.CurrentVersion>
                </S.NewsHeader>
                <S.NewsList>
                  {appNews.map((article) => (
                    <S.NewsArticle key={article.id}>
                      {hasUnreadNews && article.id === latestNewsId && (
                        <S.NewsIndicator role="status" aria-label="Новая новость" />
                      )}
                      <S.NewsArticleMeta>
                        <S.NewsVersion>{article.version}</S.NewsVersion>
                        <time dateTime={article.date}>{article.dateLabel}</time>
                      </S.NewsArticleMeta>
                      <h2>{article.title}</h2>
                      <p>{article.message}</p>
                    </S.NewsArticle>
                  ))}
                </S.NewsList>
              </S.NewsPage>
            ) : (
              <>
            {searchOpen && (
              <S.SearchField>
                <Icon name="search" />
                <input
                  aria-label="Поиск по трекам"
                  placeholder="Что хочешь послушать?"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                />
                {searchQuery && (
                  <S.IconButton aria-label="Очистить поиск" onClick={() => setSearchQuery('')}>
                    <Icon name="close" size={17} />
                  </S.IconButton>
                )}
              </S.SearchField>
            )}

            <S.Hero $isPlaylist={Boolean(activePlaylist)}>
              <S.HeroCover $tone={activePlaylist ? playlists.indexOf(activePlaylist) % 4 : 'all'}>
                {activePlaylist?.cover
                  ? <S.CoverImage src={activePlaylist.cover} alt="" />
                  : <Icon name="music" size={42} />}
              </S.HeroCover>
              <S.HeroInfo>
                <span className="eyebrow">{activePlaylist ? 'Плейлист' : 'Медиатека'}</span>
                <h1>{title}</h1>
                <p>Твоя музыка всегда под рукой</p>
                <span className="hero-count">{formatTrackCount(visibleTracks.length)}</span>
              </S.HeroInfo>
            </S.Hero>

            <S.TrackToolbar>
              <S.PlayButton
                aria-label={isPlaying && visibleTracks.some((track) => track.id === currentTrackId) ? 'Пауза' : 'Слушать'}
                title="Слушать"
                onClick={() => {
                  if (visibleTracks.some((track) => track.id === currentTrackId)) {
                    setIsPlaying((playing) => !playing)
                  } else if (visibleTracks[0]) {
                    playTrack(visibleTracks[0])
                  }
                }}
              >
                <Icon name={isPlaying && visibleTracks.some((track) => track.id === currentTrackId) ? 'pause' : 'play'} size={22} />
              </S.PlayButton>
              {activePlaylist && (
                <S.QuietAction onClick={() => navigateToView('all')}>Все треки</S.QuietAction>
              )}
              {activePlaylist && (
                <S.QuietAction $danger onClick={() => requestPlaylistDelete(activePlaylist)}>
                  <Icon name="trash" size={16} /> Удалить плейлист
                </S.QuietAction>
              )}
            </S.TrackToolbar>

            {visibleTracks.length ? (
              <S.TrackTable>
                <S.TrackHeader>
                  <span>#</span><span>Название</span><span>Длительность</span><span />
                </S.TrackHeader>
                {visibleTracks.map((track, index) => (
                  <S.TrackRow
                    key={track.id}
                    $active={currentTrackId === track.id}
                    onClick={() => playTrack(track)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault()
                        playTrack(track)
                      }
                    }}
                    onContextMenu={(event) => handleTrackContextMenu(event, track)}
                    tabIndex={0}
                    role="button"
                    aria-label={`Воспроизвести ${getTrackTitle(track)} — ${getTrackArtist(track)}`}
                  >
                    <S.TrackNumber>
                      {currentTrackId === track.id && isPlaying
                        ? <span className="playing-bars"><i /><i /><i /></span>
                        : index + 1}
                    </S.TrackNumber>
                    <S.TrackName $active={currentTrackId === track.id}>
                      <S.TrackArt $tone={index % 4}><Icon name="music" size={17} /></S.TrackArt>
                      <span><strong>{getTrackTitle(track)}</strong><small>{getTrackArtist(track)}</small></span>
                    </S.TrackName>
                    <S.TrackDuration>{formatTime(track.duration)}</S.TrackDuration>
                    <S.TrackMore
                      aria-label={`Действия с треком ${getTrackTitle(track)} — ${getTrackArtist(track)}`}
                      title="Добавить в плейлист или удалить"
                      onClick={(event) => {
                        event.stopPropagation()
                        handleTrackContextMenu(event, track)
                      }}
                    >
                      <Icon name="more" size={19} />
                    </S.TrackMore>
                  </S.TrackRow>
                ))}
              </S.TrackTable>
            ) : (
              <S.EmptyState>
                <S.EmptyIcon><Icon name={searchQuery ? 'search' : 'music'} size={27} /></S.EmptyIcon>
                <h2>{searchQuery ? 'Ничего не найдено' : activePlaylist ? 'Плейлист пока пуст' : 'Твоя музыка начинается здесь'}</h2>
                <p>{searchQuery ? 'Попробуй изменить запрос.' : activePlaylist ? 'Добавь сюда треки через меню правой кнопки мыши.' : 'Выбери папку с музыкой — приложение найдёт MP3-файлы, в том числе во вложенных папках.'}</p>
                {!searchQuery && !activePlaylist && (
                  <S.EmptyUpload onClick={openMusicFolder}>
                    <Icon name="folder" size={18} /> Найти музыку в папке
                  </S.EmptyUpload>
                )}
              </S.EmptyState>
            )}
              </>
            )}
          </S.Content>
        </S.MainColumn>

        <S.PlayerBar>
          <S.NowPlaying>
            {currentTrack ? (
              <>
                <S.TrackArt $tone={tracks.indexOf(currentTrack) % 4} $large><Icon name="music" size={20} /></S.TrackArt>
                <span><strong>{getTrackTitle(currentTrack)}</strong><small>{getTrackArtist(currentTrack)}</small></span>
              </>
            ) : (
              <>
                <S.TrackArt $tone="all" $large><Icon name="music" size={20} /></S.TrackArt>
                <span><strong>Выбери свой трек</strong><small>Музыка появится здесь</small></span>
              </>
            )}
          </S.NowPlaying>

          <S.PlayerControls>
            <S.ControlButtons>
              <S.ControlButton $active={isShuffle} aria-label="Случайный порядок" title="Случайный порядок" onClick={() => setIsShuffle((shuffle) => !shuffle)}>
                <Icon name="shuffle" size={17} />
              </S.ControlButton>
              <S.ControlButton aria-label="Предыдущий трек" title="Предыдущий трек" onClick={() => playTrackAtOffset(-1)}>
                <Icon name="previous" size={18} />
              </S.ControlButton>
              <S.MainPlayButton
                aria-label={isPlaying ? 'Пауза' : 'Воспроизвести'}
                onClick={() => {
                  if (!currentTrack && visibleTracks[0]) playTrack(visibleTracks[0])
                  else if (currentTrack) setIsPlaying((playing) => !playing)
                }}
              >
                <Icon name={isPlaying ? 'pause' : 'play'} size={19} />
              </S.MainPlayButton>
              <S.ControlButton aria-label="Следующий трек" title="Следующий трек" onClick={() => playTrackAtOffset(1)}>
                <Icon name="next" size={18} />
              </S.ControlButton>
              <S.ControlButton $active={isRepeat} aria-label="Повтор" title="Повтор текущего трека" onClick={() => setIsRepeat((repeat) => !repeat)}>
                <Icon name="repeat" size={17} />
              </S.ControlButton>
            </S.ControlButtons>
            <S.ProgressRow>
              <span>{formatTime(currentTime)}</span>
              <S.RangeInput
                aria-label="Позиция воспроизведения"
                type="range"
                min="0"
                max={trackDuration || 1}
                step="0.1"
                value={Math.min(currentTime, trackDuration || 1)}
                disabled={!trackDuration}
                style={{ '--range-progress': `${progressPercent}%` }}
                onChange={(event) => {
                  const newTime = Number(event.target.value)
                  setCurrentTime(newTime)
                  if (audioRef.current) audioRef.current.currentTime = newTime
                }}
              />
              <span>{formatTime(currentTrack?.duration || 0)}</span>
            </S.ProgressRow>
          </S.PlayerControls>

          <S.VolumeControl>
            <Icon name="volume" size={18} />
            <S.RangeInput
              aria-label="Громкость"
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              style={{ '--range-progress': `${volumePercent}%` }}
              onChange={(event) => setVolume(Number(event.target.value))}
            />
          </S.VolumeControl>
        </S.PlayerBar>

        <input
          ref={fileInputRef}
          type="file"
          accept=".mp3,audio/mpeg,audio/mp3"
          multiple
          hidden
          onChange={(event) => {
            addFiles(event.target.files)
            event.target.value = ''
          }}
        />
        <input
          ref={folderInputRef}
          type="file"
          accept=".mp3,audio/mpeg,audio/mp3"
          multiple
          webkitdirectory=""
          hidden
          onChange={(event) => {
            addFiles(event.target.files, 'folder')
            event.target.value = ''
          }}
        />
        <audio
          ref={audioRef}
          src={currentTrack?.url}
          onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
          onDurationChange={(event) => {
            const duration = event.currentTarget.duration
            if (currentTrack && Number.isFinite(duration)) {
              updateTrackDuration(currentTrack.id, duration)
            }
          }}
          onLoadedMetadata={(event) => {
            if (currentTrack) updateTrackDuration(currentTrack.id, event.currentTarget.duration)
          }}
          onEnded={handleEnded}
        />

        {contextMenu && (
          <S.MenuBackdrop onClick={() => setContextMenu(null)}>
            <S.ContextMenu
              style={{ left: contextMenu.x, top: contextMenu.y }}
              onClick={(event) => event.stopPropagation()}
              onContextMenu={(event) => event.preventDefault()}
            >
              {contextMenu.type === 'track' ? (
                <>
                  <S.ContextTitle>Добавить в плейлист</S.ContextTitle>
                  {playlists.length ? playlists.map((playlist, index) => (
                    <S.ContextItem key={playlist.id} onClick={() => handleContextAdd(playlist, contextMenu.track)}>
                      <S.PlaylistCover $tone={index % 4} $small>
                        {playlist.cover
                          ? <S.CoverImage src={playlist.cover} alt="" />
                          : <Icon name="music" size={14} />}
                      </S.PlaylistCover>
                      <span>{playlist.name}</span>
                      {playlist.trackIds.includes(contextMenu.track.id) && <Icon name="check" size={16} />}
                    </S.ContextItem>
                  )) : (
                    <S.ContextHint>Сначала создай свой плейлист</S.ContextHint>
                  )}
                  <S.ContextDivider />
                  <S.ContextItem onClick={() => openPlaylistModal(contextMenu.track)}>
                    <S.ActionIcon $purple $small><Icon name="plus" size={16} /></S.ActionIcon>
                    <span>Новый плейлист</span>
                  </S.ContextItem>
                  {activePlaylist?.trackIds.includes(contextMenu.track.id) && (
                    <>
                      <S.ContextDivider />
                      <S.ContextItem onClick={() => removeTrackFromPlaylist(activePlaylist, contextMenu.track)}>
                        <Icon name="close" size={17} />
                        <span>Убрать из плейлиста</span>
                      </S.ContextItem>
                    </>
                  )}
                  <S.ContextItem $danger onClick={() => requestTrackDelete(contextMenu.track)}>
                    <Icon name="trash" size={17} />
                    <span>Удалить из медиатеки</span>
                  </S.ContextItem>
                </>
              ) : (
                <>
                  <S.ContextTitle>{contextMenu.playlist.name}</S.ContextTitle>
                  <S.ContextItem $danger onClick={() => requestPlaylistDelete(contextMenu.playlist)}>
                    <Icon name="trash" size={17} />
                    <span>Удалить плейлист</span>
                  </S.ContextItem>
                </>
              )}
            </S.ContextMenu>
          </S.MenuBackdrop>
        )}

        {playlistModalOpen && (
          <S.ModalBackdrop onClick={() => setPlaylistModalOpen(false)}>
            <S.PlaylistModal
              role="dialog"
              aria-modal="true"
              aria-labelledby="playlist-modal-title"
              onClick={(event) => event.stopPropagation()}
              onSubmit={createPlaylist}
            >
              <S.ModalClose aria-label="Закрыть" onClick={() => setPlaylistModalOpen(false)}>
                <Icon name="close" size={20} />
              </S.ModalClose>
              <S.ModalIcon><Icon name="music" size={24} /></S.ModalIcon>
              <h2 id="playlist-modal-title">Создай плейлист</h2>
              <p>{pendingTrack ? `Добавим «${pendingTrack.title}» в новый плейлист` : 'Собери музыку под своё настроение.'}</p>
              <label htmlFor="playlist-name">Название</label>
              <S.PlaylistNameInput
                ref={nameInputRef}
                id="playlist-name"
                value={playlistName}
                onChange={(event) => setPlaylistName(event.target.value)}
                placeholder="Например, Вечерний вайб"
                maxLength={60}
                required
              />
              <S.CoverPicker htmlFor="playlist-cover">
                <S.CoverPreview>
                  {playlistCover
                    ? <S.CoverImage src={playlistCover} alt="" />
                    : <Icon name="image" size={22} />}
                </S.CoverPreview>
                <span>{playlistCover ? 'Изменить фото обложки' : 'Добавить фото обложки'}</span>
              </S.CoverPicker>
              <input
                id="playlist-cover"
                type="file"
                accept="image/*"
                hidden
                onChange={selectPlaylistCover}
              />
              <S.CreateButton type="submit" disabled={!playlistName.trim()}>Создать плейлист</S.CreateButton>
            </S.PlaylistModal>
          </S.ModalBackdrop>
        )}
        {confirmAction && (
          <S.ModalBackdrop onClick={() => setConfirmAction(null)}>
            <S.ConfirmModal
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="delete-dialog-title"
              aria-describedby="delete-dialog-description"
              onClick={(event) => event.stopPropagation()}
            >
              <S.ModalClose aria-label="Отмена" onClick={() => setConfirmAction(null)}>
                <Icon name="close" size={20} />
              </S.ModalClose>
              <S.ModalIcon $danger><Icon name="trash" size={22} /></S.ModalIcon>
              <h2 id="delete-dialog-title">
                {confirmAction.type === 'playlist' ? 'Удалить плейлист?' : 'Удалить трек?'}
              </h2>
              <p id="delete-dialog-description">
                {confirmAction.type === 'playlist'
                  ? `«${confirmAction.item.name}» будет удалён. Треки останутся в медиатеке.`
                  : `«${confirmAction.item.title}» будет удалён из медиатеки и всех плейлистов.`}
              </p>
              <S.ConfirmActions>
                <S.CancelButton onClick={() => setConfirmAction(null)}>Отмена</S.CancelButton>
                <S.DangerButton onClick={confirmDelete}>Удалить</S.DangerButton>
              </S.ConfirmActions>
            </S.ConfirmModal>
          </S.ModalBackdrop>
        )}
      </S.AppShell>
      </>
  )
}

export default MusicPlayer
