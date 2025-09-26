import {Component} from 'react'
import {FaSearch} from 'react-icons/fa'

import SongCard from '../SongCard'

import './index.css'

class PlayList extends Component {
  //   state = {searchText: ''}
  constructor(props) {
    super(props)
    this.state = {
      searchText: '',
      initialTracksList: props.initialTracksList,
      filteredList: props.initialTracksList,
    }
  }

  onClickDeleteSong = id => {
    console.log('button clicked')
    const {initialTracksList} = this.state
    const updatedList = initialTracksList.filter(eachSong => eachSong.id !== id)
    this.setState({filteredList: updatedList})
  }

  onChangeSearch = event => {
    this.setState({searchText: event.target.value})
    const {initialTracksList} = this.state
    const searchList = initialTracksList.filter(eachSong =>
      eachSong.name.toLowerCase().includes(event.target.value.toLowerCase()),
    )
    this.setState({filteredList: searchList})
  }

  renderPlaylistCover = () => (
    <div className="singer-cover-container">
      <div className="singer-details-container">
        <h1 className="main-heading">Ed Shreen</h1>
        <p className="singer-paragraph">Singer</p>
      </div>
    </div>
  )

  renderPlaylist = () => {
    const {searchText, filteredList} = this.state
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
              placeholder="search"
            />
            <button type="button" className="search-button">
              <FaSearch />
            </button>
          </div>
        </div>
        <ul className="songs-list-container">
          {filteredList.map(eachSongDetails => (
            <SongCard
              key={eachSongDetails.id}
              songDetails={eachSongDetails}
              onClickDeleteSong={this.onClickDeleteSong}
            />
          ))}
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
