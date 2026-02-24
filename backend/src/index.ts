import "reflect-metadata";
import { createExpressServer, useContainer } from "routing-controllers";
import { Container } from "inversify";
import { OrganizationController } from "./controllers/OrganizationController";
import { OrganizationService } from "./services/OrganizationService";
import * as dotenv from "dotenv";

dotenv.config();

const container = new Container();
container.bind(OrganizationService).toSelf();
container.bind(OrganizationController).toSelf();

useContainer(container);

const app = createExpressServer({
    cors: true,
    controllers: [OrganizationController],
    routePrefix: "/api/v1",
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
