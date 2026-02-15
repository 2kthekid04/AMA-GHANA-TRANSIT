// Simple confetti effect for celebration
const confetti = {
    fire: () => {
        // Create confetti elements
        const colors = ['#CE1126', '#FCD116', '#006B3F', '#000000'];
        const container = document.createElement('div');
        container.className = 'confetti-container';
        container.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 9999;
            overflow: hidden;
        `;
        document.body.appendChild(container);

        for (let i = 0; i < 100; i++) {
            const confettiPiece = document.createElement('div');
            const color = colors[Math.floor(Math.random() * colors.length)];
            const left = Math.random() * 100;
            const top = Math.random() * 100;
            const size = Math.random() * 10 + 5;
            const rotation = Math.random() * 360;
            const animationDuration = Math.random() * 2 + 1;
            
            confettiPiece.style.cssText = `
                position: absolute;
                left: ${left}%;
                top: ${top}%;
                width: ${size}px;
                height: ${size}px;
                background-color: ${color};
                border-radius: 50%;
                transform: rotate(${rotation}deg);
                animation: confettiFall ${animationDuration}s ease-out forwards;
            `;
            
            container.appendChild(confettiPiece);
        }

        // Add confetti fall animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes confettiFall {
                0% {
                    transform: translateY(0) rotate(0deg);
                    opacity: 1;
                }
                100% {
                    transform: translateY(100vh) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);

        // Remove container after animation
        setTimeout(() => {
            document.body.removeChild(container);
            document.head.removeChild(style);
        }, 3000);
    }
};

export default confetti;    