# Skrubblista
## A digital event screen
[![Last Commit][last-commit-shield]][last-commit-url]
[![Build Status][build-shield]][build-url]
[![Repo Size][repo-size-shield]][repo-size-url]
[![Author][author-shield]][author-url]


## Table of Contents
- [About the project](#about-the-project)
- [Features](#features)
- [Screenshots](#screenshots)
- [Built with](#built-with)
- [Getting started](#getting-started)
- [Contribute](#contribute)
- [Acknowledgements](#acknowledgements)

# About the Project
Skrubblista is a digital tally system for small communities, such as those at Chalmers Student Union. It runs on a display in shared community spaces, showing real-time inventory counts and enabling barcode-scanner purchases from the shop.

## Built with
![Vite][vite-shield]
![React][react-shield]
![Docker][docker-shield]
![TypeScript][typescript-shield]


## Features


## Screenshots
![Screenshot of skrubblista shoppage](images/shop.png)
![Screenshot of skrubblista loginpge](images/login.png)

# Getting started

## Installation

1. Clone the repo
    ```sh
    git clone https://github.com/erikpersson0884/skrubblista.git
    ```

2. Install dependencies
    ```
    cd skrubblista

    npm run install
    ```
3. Set up development backend

      This can be done using backend found at https://github.com/olillin/strecklista-backend
4. Create a client with at least the following scopes: `transactions.create` `items.read` `items.update` `group.read`. Refer to the backend documentation for more information on how to create a client.

4. Set environmental variables
    Create a `.env` file in the root of the project and add the following variables:
    ```
    VITE_STRECKLISTA_CLIENT_ID=your_client_id_here
    VITE_STRECKLISTA_CLIENT_SECRET=your_client_secret_here
    VITE_API_URL=http://localhost:8080
    ```
    You can also use the `.env.example` file as a template for your `.env` file.



## Usage
After installation, you simply run the application with a single command from root.
```sh 
npm run dev
```


# Contribute
If you have a suggestion that would make this better, please fork the repo and create a pull request. You can also simply open an issue!

Don't forget to give the project a star! Thanks again!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/myCoolFeature`)
3. Commit your Changes (`git commit -m 'Add a very cool feature!'`)
4. Push to the Branch (`git push origin feature/myCoolFeature`)
5. Open a Pull Request


## Acknowledgments
- <a href="https://github.com/olillin">Cal</a> for developing <a href="https://github.com/olillin/strecklista-backend">the backend</a> used for this web application











<!--  CONFIG FOR README.md   -->

<!-- Repo info Shields -->
[last-commit-shield]: https://img.shields.io/github/last-commit/erikpersson0884/skrubblista/main?style=for-the-badge&cacheSeconds=30


[last-commit-url]: https://github.com/erikpersson0884/skrubblista/commits/main
[repo-size-shield]: https://img.shields.io/github/repo-size/erikpersson0884/skrubblista?style=for-the-badge&cacheSeconds=60
[repo-size-url]: https://github.com/erikpersson0884/skrubblista
[author-shield]: https://img.shields.io/badge/Author-Erik%20Persson-purple?style=for-the-badge
[author-url]: https://github.com/erikpersson0884
[stars-shield]: https://img.shields.io/github/stars/erikpersson0884/skrubblista?style=for-the-badge
[stars-url]: https://github.com/erikpersson0884/skrubblista/stargazers
[build-shield]: https://img.shields.io/github/actions/workflow/status/erikpersson0884/skrubblista/.github/workflows/build-and-push.yml?branch=main&style=for-the-badge
[build-url]: https://github.com/erikpersson0884/skrubblista/actions


<!-- Frameworks & Languages Shields -->
[vite-shield]: https://img.shields.io/badge/Vite-646CFF?logo=Vite&logoColor=white&style=for-the-badge
[react-shield]: https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=white&style=for-the-badge
[next-shield]: https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white&style=for-the-badge
[vitest-shield]: https://img.shields.io/badge/Vitest-3E7CFF?logo=vitest&logoColor=white&style=for-the-badge
[prisma-shield]: https://img.shields.io/badge/Prisma-3178C6?logo=prisma&logoColor=white&style=for-the-badge
[docker-shield]: https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white&style=for-the-badge
[typescript-shield]: https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white&style=for-the-badge
[express-shield]: https://img.shields.io/badge/Express.js-000000?logo=express&logoColor=white&style=for-the-badge

