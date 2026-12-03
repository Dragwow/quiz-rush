import User from "../entity/User.jsx";

export default class GameManager {
    constructor(settings, playerData, questions) {
        this.category = settings.category;
        this.questionsPerPlayer = Math.min(
            5,
            Math.max(3, settings.questionsPerPlayer ?? 3)
        );

        this.turnOrder = settings.turnOrder === "sequential"
            ? "sequential"
            : "alternate";

        this.questions = questions;
        this.players = this.createPlayers(playerData);

        this.turns = [];
        this.currentTurnIndex = 0;
        this.gameFinished = false;

        this.createTurns();
    }

    createPlayers(playerData) {
        return playerData.map((player, index) => {
            return new User(index + 1, player.name, player.color);
        });
    }

    shuffleQuestions(questionList) {
        const shuffled = [...questionList];

        for (let i = shuffled.length - 1; i > 0; i--) {
            const randomIndex = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[randomIndex]] =
                [shuffled[randomIndex], shuffled[i]];
        }

        return shuffled;
    }

    getQuestionsByCategory() {
        if (this.category === "Mixed") {
            return this.questions;
        }

        return this.questions.filter(
            question => question.category === this.category
        );
    }

    drawQuestions(questionList, count) {
        const drawn = [];
        let deck = [];

        while (drawn.length < count) {
            if (deck.length === 0) {
                deck = this.shuffleQuestions(questionList);
            }

            drawn.push(deck.pop());
        }

        return drawn;
    }

    createTurns() {
        const availableQuestions = this.getQuestionsByCategory();

        if (availableQuestions.length === 0) {
            throw new Error("No questions available for this category.");
        }

        const turnOwners = [];

        if (this.turnOrder === "alternate") {
            for (let round = 0; round < this.questionsPerPlayer; round++) {
                this.players.forEach(player => turnOwners.push(player));
            }
        } else {
            this.players.forEach(player => {
                for (let i = 0; i < this.questionsPerPlayer; i++) {
                    turnOwners.push(player);
                }
            });
        }

        const drawn = this.drawQuestions(availableQuestions, turnOwners.length);

        this.turns = turnOwners.map((player, index) => ({
            playerId: player.id,
            question: drawn[index]
        }));
    }

    getCurrentTurn() {
        if (this.gameFinished) {
            return null;
        }

        return this.turns[this.currentTurnIndex] ?? null;
    }

    getCurrentPlayer() {
        const currentTurn = this.getCurrentTurn();

        if (!currentTurn) {
            return null;
        }

        return this.players.find(
            player => player.id === currentTurn.playerId
        ) ?? null;
    }

    isNewPlayerTurn() {
        if (this.gameFinished) {
            return false;
        }

        if (this.currentTurnIndex === 0) {
            return true;
        }

        return this.turns[this.currentTurnIndex - 1].playerId !==
            this.turns[this.currentTurnIndex].playerId;
    }

    getQuestionProgress() {
        const turn = this.getCurrentTurn();

        if (!turn) {
            return { current: this.questionsPerPlayer, total: this.questionsPerPlayer };
        }

        const current = this.turns
            .slice(0, this.currentTurnIndex + 1)
            .filter(item => item.playerId === turn.playerId).length;

        return { current, total: this.questionsPerPlayer };
    }

    getReviewItems() {
        const used = new Map();

        return this.turns.flatMap((turn, index) => {
            const player = this.players.find(item => item.id === turn.playerId);
            const answerIndex = used.get(player.id) ?? 0;
            const answer = player.answers[answerIndex];

            used.set(player.id, answerIndex + 1);

            return answer ? [{ turnNumber: index + 1, player, answer }] : [];
        });
    }

    submitAnswer(selectedAnswer) {
        const currentTurn = this.getCurrentTurn();
        const currentPlayer = this.getCurrentPlayer();

        if (!currentTurn || !currentPlayer) {
            return null;
        }

        const result = currentPlayer.saveAnswer(
            currentTurn.question,
            selectedAnswer
        );

        this.nextTurn();

        return result;
    }

    nextTurn() {
        this.currentTurnIndex++;

        if (this.currentTurnIndex >= this.turns.length) {
            this.gameFinished = true;
        }
    }

    getLeaderBoard() {
        return [...this.players].sort((a, b) => b.score - a.score);
    }

    getRankedLeaderBoard() {
        let previousScore = null;
        let previousRank = 0;

        return this.getLeaderBoard().map((player, index) => {
            const rank = player.score === previousScore
                ? previousRank
                : index + 1;

            previousScore = player.score;
            previousRank = rank;

            return { player, rank };
        });
    }

    getWinners() {
        const leaderBoard = this.getLeaderBoard();

        if (leaderBoard.length === 0) {
            return [];
        }

        const highestScore = leaderBoard[0].score;

        return leaderBoard.filter(player => player.score === highestScore);
    }

    reset() {
        this.players.forEach(player => player.reset());
        this.currentTurnIndex = 0;
        this.gameFinished = false;
        this.createTurns();
    }
}
