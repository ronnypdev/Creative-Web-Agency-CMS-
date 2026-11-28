# Payload TanStack Blank Template

This TanStack Start template comes configured with the bare minimum to get started on anything you need.

## Quick start

This template can be deployed directly from our Cloud hosting and it will setup MongoDB and cloud S3 object storage for media.

## Quick Start - local setup

To spin up this template locally, follow these steps:

### Clone

After you click the `Deploy` button above, you'll want to have standalone copy of this repo on your machine. If you've already cloned this repo, skip to [Development](#development).

### Development

1. First [clone the repo](#clone) if you have not done so already
2. `cd my-project && cp .env.example .env` to copy the example environment variables. You'll need to add the `DATABASE_URL` from your Cloud project to your `.env` if you want to use S3 storage and the MongoDB database that was created for you.

3. `pnpm install && pnpm dev` to install dependencies and start the dev server
4. open `http://localhost:3000` to open the app in your browser

That's it! Changes made in `./src` will be reflected in your app. Follow the on-screen instructions to login and create your first admin user. Then check out [Production](#production) once you're ready to build and serve your app, and [Deployment](#deployment) when you're ready to go live.

#### Docker (Optional)

If you prefer to use Docker for local development instead of a local MongoDB instance, the provided docker-compose.yml file can be used.

To do so, follow these steps:

- Modify the `DATABASE_URL` in your `.env` file to `mongodb://mongo/<dbname>`
- Run `docker-compose up` to start the database, optionally pass `-d` to run in the background.

## Production

To build and serve the template in production mode, run `pnpm build && pnpm start`.

## Frontend style guide

The [public-site stylesheet](src/app/_frontend/styles.css) defines the shared colors, typography, spacing, and controls for routes under `_frontend`.

| Element | Size     | Typical use                        |
| ------- | -------- | ---------------------------------- |
| `h1`    | 40–64 px | Page title                         |
| `h2`    | 32–64 px | Major section title                |
| `h3`    | 24–32 px | Subsection title                   |
| `h4`    | 20 px    | Component title                    |
| `h5`    | 16 px    | Card heading or compact subheading |
| `h6`    | 14 px    | Small nested heading               |

Choose heading levels by document outline. Geist is the default. Apply `.text-service-title` for the Open Sans treatment used by the service category titles, and `.text-display` for large figures such as statistics. The fonts are served locally and their licenses are in the [fonts directory](src/app/_frontend/fonts).

- Use `--color-background` for the white page canvas and `.surface` for cool-gray sections. Use `.text-muted` for secondary copy and `hr` for a thematic break.
- Body copy is 16 px. Use `.text-lead` for 20 px introductory copy and `.text-small` for 14 px captions. Use the `--space-*` tokens for local gaps, `.container` for page gutters, and `.section` for section padding.
- Links in copy are underlined by default. Use `.text-link` for an underlined action with the Figma arrow. Apply `.button` to prominent links or buttons, and add `.button-secondary` for the outlined variant.
- Text inputs, selects, and textareas receive the base field styles automatically. Use `.field` to group a control with its linked label and `.field-label` for the label. Associate `.field-hint` or `.field-error` with the control using `aria-describedby`, and set `aria-invalid="true"` when the field has an error.

## How it works

The Payload config is tailored specifically to the needs of most websites. It is pre-configured in the following ways:

### Collections

See the [Collections](https://payloadcms.com/docs/configuration/collections) docs for details on how to extend this functionality.

- #### Users (Authentication)

  Users are auth-enabled collections that have access to the admin panel.

  For additional help, see the official [Auth Example](https://github.com/payloadcms/payload/tree/main/examples/auth) or the [Authentication](https://payloadcms.com/docs/authentication/overview#authentication-overview) docs.

- #### Media

  This is the uploads enabled collection. It features pre-configured sizes, focal point and manual resizing to help you manage your pictures.

### Docker

Alternatively, you can use [Docker](https://www.docker.com) to spin up this template locally. To do so, follow these steps:

1. Follow [steps 1 and 2 from above](#development), the docker-compose file will automatically use the `.env` file in your project root
1. Next run `docker-compose up`
1. Follow [steps 4 and 5 from above](#development) to login and create your first admin user

That's it! The Docker instance will help you get up and running quickly while also standardizing the development environment across your teams.

## Questions

If you have any issues or questions, reach out to us on [Discord](https://discord.com/invite/payload) or start a [GitHub discussion](https://github.com/payloadcms/payload/discussions).
