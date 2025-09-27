import {Component} from 'react'
import {FaSearch} from 'react-icons/fa'

import SongCard from '../SongCard'

import './index.css'

class PlayList extends Component {
  state = {searchText: '', initialTracksList: []}
  //   constructor(props) {
  //     super(props)
  //     this.state = {
  //       searchText: '',
  //       initialTracksList: props.initialTracksList,
  //       searchResult: [],
  //     }
  //   }

  componentDidMount() {
    this.updateState()
  }

  updateState = () => {
    const {initialTracksList} = this.props
    this.setState({initialTracksList})
  }

  onClickDeleteSong = id => {
    const {initialTracksList} = this.state
    const updatedList = initialTracksList.filter(eachSong => eachSong.id !== id)
    this.setState({initialTracksList: updatedList})
  }

  onChangeSearch = event => this.setState({searchText: event.target.value})

  renderPlaylistCover = () => (
    <div className="singer-cover-container">
      <div className="singer-details-container">
        <h1 className="main-heading">Ed Sheeran</h1>
        <p className="singer-paragraph">Singer</p>
      </div>
    </div>
  )

  renderNoSongs = () => (
    <div className="no-songs-container">
      <p className="no-songs-text">No Songs Found</p>
    </div>
  )

  handleListView = () => {
    const {searchText, initialTracksList} = this.state
    if (searchText) {
      const searchedSongs = initialTracksList.filter(eachSong =>
        eachSong.name.toLowerCase().includes(searchText.toLocaleLowerCase()),
      )
      return searchedSongs.length > 0
        ? searchedSongs.map(eachSong => (
            <SongCard
              key={eachSong.id}
              songDetails={eachSong}
              onClickDeleteSong={this.onClickDeleteSong}
            />
          ))
        : this.renderNoSongs()
    }
    return initialTracksList.length === 0
      ? this.renderNoSongs()
      : initialTracksList.map(eachSong => (
          <SongCard
            key={eachSong.id}
            songDetails={eachSong}
            onClickDeleteSong={this.onClickDeleteSong}
          />
        ))
  }

  renderPlaylist = () => {
    const {searchText} = this.state
    return (
      <div className="songs-play-list-container">
        <div className="songs-search-container">
          <h1 className="songs-playlist-heading">Songs Playlist</h1>
          <div className="search-border">
            <input
              type="search"
              value={searchText}
              onChange={this.onChangeSearch}
              className="search-bar"
              placeholder="Search"
            />
            <button type="button" className="search-button">
              <FaSearch />
            </button>
          </div>
        </div>
        <ul className="songs-list-container">
          {/* {searchResult.length === 1 && searchText !== '' < 1
            ? initialTracksList.map(eachSongDetails => (
                <SongCard
                  key={eachSongDetails.id}
                  songDetails={eachSongDetails}
                  onClickDeleteSong={this.onClickDeleteSong}
                />
              ))
            : this.renderNoSongs()} */}
          {this.handleListView()}
        </ul>
      </div>
    )
  }

  render() {
    return (
      <div className="bg-container">
        <div className="inner-container">
          {this.renderPlaylistCover()}
          {this.renderPlaylist()}
        </div>
      </div>
    )
  }
}

export default PlayList
