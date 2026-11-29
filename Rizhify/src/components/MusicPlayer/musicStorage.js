const DATABASE_NAME = 'rhythm-player'
const DATABASE_VERSION = 1
const TRACKS_STORE = 'tracks'
const PLAYLISTS_STORE = 'playlists'

let pendingWrite = Promise.resolve()

const openDatabase = () => new Promise((resolve, reject) => {
  if (!('indexedDB' in window)) {
    reject(new Error('IndexedDB is unavailable'))
    return
  }

  const request = window.indexedDB.open(DATABASE_NAME, DATABASE_VERSION)
  let settled = false

  request.onupgradeneeded = () => {
    const database = request.result
    if (!database.objectStoreNames.contains(TRACKS_STORE)) {
      database.createObjectStore(TRACKS_STORE, { keyPath: 'id' })
    }
    if (!database.objectStoreNames.contains(PLAYLISTS_STORE)) {
      database.createObjectStore(PLAYLISTS_STORE, { keyPath: 'id' })
    }
  }

  request.onerror = () => {
    settled = true
    reject(request.error ?? new Error('Unable to open the music database'))
  }

  request.onblocked = () => {
    settled = true
    reject(new Error('The music database upgrade is blocked'))
  }

  request.onsuccess = () => {
    if (settled) {
      request.result.close()
      return
    }
    request.result.onversionchange = () => request.result.close()
    resolve(request.result)
  }
})

export const loadMusicLibrary = async () => {
  const database = await openDatabase()

  return new Promise((resolve, reject) => {
    const transaction = database.transaction([TRACKS_STORE, PLAYLISTS_STORE], 'readonly')
    const trackRequest = transaction.objectStore(TRACKS_STORE).getAll()
    const playlistRequest = transaction.objectStore(PLAYLISTS_STORE).getAll()
    let tracks
    let playlists

    transaction.oncomplete = () => {
      database.close()
      resolve({
        tracks: tracks.sort((first, second) => first.position - second.position),
        playlists: playlists.sort((first, second) => first.position - second.position),
      })
    }
    transaction.onerror = () => {
      database.close()
      reject(transaction.error ?? new Error('Unable to read the music library'))
    }
    transaction.onabort = () => {
      database.close()
      reject(transaction.error ?? new Error('Reading the music library was aborted'))
    }
    trackRequest.onsuccess = () => {
      tracks = trackRequest.result
    }
    playlistRequest.onsuccess = () => {
      playlists = playlistRequest.result
    }
  })
}

const writeMusicLibrary = async (tracks, playlists) => {
  const database = await openDatabase()

  return new Promise((resolve, reject) => {
    const transaction = database.transaction([TRACKS_STORE, PLAYLISTS_STORE], 'readwrite')
    const trackStore = transaction.objectStore(TRACKS_STORE)
    const playlistStore = transaction.objectStore(PLAYLISTS_STORE)

    trackStore.clear()
    playlistStore.clear()
    tracks.forEach(({ id, title, artist, fileName, blob, duration }, position) => {
      trackStore.put({ id, title, artist, fileName, blob, duration, position })
    })
    playlists.forEach((playlist, position) => playlistStore.put({ ...playlist, position }))

    transaction.oncomplete = () => {
      database.close()
      resolve()
    }
    transaction.onerror = () => {
      database.close()
      reject(transaction.error ?? new Error('Unable to save the music library'))
    }
    transaction.onabort = () => {
      database.close()
      reject(transaction.error ?? new Error('Saving the music library was aborted'))
    }
  })
}

export const saveMusicLibrary = (tracks, playlists) => {
  const nextWrite = pendingWrite.then(() => writeMusicLibrary(tracks, playlists))
  pendingWrite = nextWrite.catch(() => {})
  return nextWrite
}
