import { useState } from 'react';
import './App.css';
import { TwitterFollowCard } from './TwitterFollowCard';

const users = [
    {
        name: 'Miguel Ángel Durán',
        userName: 'midudev',
        isFollowing: true
    },
    {
        name: 'Pablo H.',
        userName: 'pheralb',
        isFollowing: false
    },
    {
        name: 'Paco Hernández',
        userName: 'PacoHdezs',
        isFollowing: true
    },
    {
        name: 'Tomás',
        userName: 'TMChein',
        isFollowing: false
    }
]

export function App(){ 
    return (
        <section className='App'>
        {
            users.map(user => {
                const {name, userName, isFollowing} = user
                return (
                    <TwitterFollowCard key={`App`+userName} userName={userName} initialIsFollowing={isFollowing}>
                        {name}
                    </TwitterFollowCard>
                )
            })
        }
        </section>
    )  
}