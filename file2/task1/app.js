import { Application, Graphics } from 'pixi.js';

(async () => {
    const app = new Application();

    await app.init({
        width: 400,
        height: 400,
        backgroundColor: 0x333333,
    });

    document.body.appendChild(app.canvas);

    const rectangle = new Graphics();
    rectangle.rect(-50, -30, 100, 60);
    rectangle.fill(0x66CCFF);

    rectangle.x = app.screen.width / 2;
    rectangle.y = app.screen.height / 2;

    app.stage.addChild(rectangle);

    app.ticker.add((ticker) => {
        rectangle.rotation += 0.05 * ticker.deltaTime;
    });
})();