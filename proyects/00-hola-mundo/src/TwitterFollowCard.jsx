import { useState } from "react"

export function TwitterFollowCard( {children, userName, initialIsFollowing} ){ 
    
    const [isFollowingState, setIsFollowingState] = useState(initialIsFollowing)
    const imgSrc = `https://unavatar.io/${userName}`
    const text = isFollowingState ? 'Siguiendo' : 'Seguir'
    const buttonClassName = isFollowingState ? 'tw-followCard-button is-following' : 'tw-followCard-button'
    const handleClick = () => { setIsFollowingState(!isFollowingState) }

    return (
        <article className='tw-followCard'>
            <header className='tw-followCard-header'>
                <img 
                    className='tw-followCard-avatar'
                    alt="ReactAvatar de midudev logo" 
                    src={imgSrc}
                />
                <div className='tw-followCard-info'>
                    {children}
                    <span className='tw-followCard-infoUserName'>@{userName}</span>
                </div>
            </header>
            <aside>
                <button className={buttonClassName} onClick={handleClick}>
                    <span className="tw-followCard-text">{text}</span>
                    <span className="tw-followCard-stopFollow">Dejar de seguir</span>
                </button>
            </aside>
        </article>
    )
}