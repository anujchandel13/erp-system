import { createApp } from './app';
import config from './config/config';

const app = createApp ();

const port = config.PORT || 3001;

app.listen(port, () =>
  console.log(`API services application listening at http://localhost:${port}`)
);