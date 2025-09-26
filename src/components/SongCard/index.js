import {FaTrash} from 'react-icons/fa'

import './index.css'

const SongCard = props => {
  const {songDetails, onClickDeleteSong} = props
  const {id, imageUrl, name, genre, duration} = songDetails

  const onClickDelete = () => onClickDeleteSong(id)

  return (
    <li className="song-card" key={id}>
      <div className="song-image-container">
        <img src={imageUrl} alt={name} className="song-image" />
      </div>
      <div className="song-card-details-container">
        <div className="song-name-container">
          <h2 className="song-name">{name}</h2>
          <p className="song-genre">{genre}</p>
        </div>
        <div className="song-duration-container">
          <p className="song-duration">{duration}</p>
          <div>
            <button
              type="button"
              className="delete-button"
              onClick={onClickDelete}
            >
              <FaTrash />
            </button>
          </div>
        </div>
      </div>
    </li>
  )
}

export default SongCard
