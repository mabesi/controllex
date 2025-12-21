/**
 * ControlleX Social - Demo Users
 * 
 * Pre-configured users for demonstrating the application.
 * Each user represents a different skill level to show varied interactions.
 */

import type { User } from '../types';

export const demoUsers: User[] = [
    // English-speaking users
    {
        id: 'user-alice',
        username: 'alice',
        password: 'demo123',
        name: 'Alice Chen',
        avatar: '👩‍💻',
        bio: 'State management expert. I love helping developers understand complex concepts in simple ways.',
        role: 'State Expert',
        language: 'en'
    },
    {
        id: 'user-bob',
        username: 'bob',
        password: 'demo123',
        name: 'Bob Miller',
        avatar: '👨‍🔧',
        bio: 'React developer learning about state management. Always experimenting with new patterns.',
        role: 'React Developer',
        language: 'en'
    },
    {
        id: 'user-carol',
        username: 'carol',
        password: 'demo123',
        name: 'Carol Johnson',
        avatar: '👩‍🎓',
        bio: 'Junior developer just starting my journey. Excited to learn about frontend development!',
        role: 'Beginner',
        language: 'en'
    },
    // Brazilian Portuguese-speaking users
    {
        id: 'user-lucas',
        username: 'lucas',
        password: 'demo123',
        name: 'Lucas Oliveira',
        avatar: '👨‍💻',
        bio: 'Desenvolvedor frontend apaixonado por React e TypeScript. Sempre buscando novas tecnologias!',
        role: 'Dev Frontend',
        language: 'pt'
    },
    {
        id: 'user-marina',
        username: 'marina',
        password: 'demo123',
        name: 'Marina Costa',
        avatar: '👩‍🚀',
        bio: 'Engenheira de software focada em arquitetura frontend. Amo compartilhar conhecimento!',
        role: 'Tech Lead',
        language: 'pt'
    },
    {
        id: 'user-pedro',
        username: 'pedro',
        password: 'demo123',
        name: 'Pedro Henrique',
        avatar: '🧑‍💻',
        bio: 'Iniciante em programação, estudando React e aprendendo sobre gerenciamento de estado.',
        role: 'Iniciante',
        language: 'pt'
    }
];

export function findUserByUsername(username: string): User | undefined {
    return demoUsers.find(u => u.username === username);
}

export function findUserById(id: string): User | undefined {
    return demoUsers.find(u => u.id === id);
}

export function validateCredentials(username: string, password: string): User | null {
    const user = findUserByUsername(username);
    if (user && user.password === password) {
        return user;
    }
    return null;
}

