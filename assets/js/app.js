document.addEventListener('DOMContentLoaded', () => {
    const allProjects = [
        {
            id: 'xdesign-hackathon',
            title: 'Diarium (Hackathon win)',
            company: 'XDesign x CODE University Hackathon',
            meta: 'three.js · ElevenLabs · Voice Diary',
            date: '2026',
            summary: 'Spotify Wrapped for your life: a diary you speak, bound into a 3D book every week, read back by a tape recorder, and delivered as a box.',
            content: [
                `Every December, Spotify Wrapped tells you what your year sounded like, and
                YouTube and half the apps on your phone do the same. I wanted that for life
                itself, not for what I streamed. But a recap of your life needs something to
                recap, and that something is a diary. So the idea became Diarium, and instead
                of waiting a whole year, it hands you your recap every week and every month.
                At the XDesign x Code University Hackathon in Berlin, we built it in one day and won Best Design
                out of the top nine teams that pitched.`,
                {
                    image: 'assets/img/projects/xdesign-hackathon/diarium_cover.webp',
                    caption: 'Every week gets its own book. This one is green leather, under a warm desk lamp.'
                },
                `Diarium is a diary you speak. You talk for a minute and the page writes
                itself. At the end of the week, it is bound into a real-looking 3D book with
                handwriting, taped photos, train tickets, receipts, and stickers. Every week
                stands on a shelf, and a tape recorder reads it back to you.`,
                `A memo should keep more than your words. If you record it sitting on the
                beach, the waves come with it. A dog barking, someone walking past, the tram
                outside: the sounds around you get recreated as sound effects and layered
                under the entry. The location is saved too, and from OpenStreetMap the place
                becomes an AI-generated 3D scene with you in it as a figure, frozen at the
                moment you spoke. Reading an old entry is then less like reading and more
                like stepping back in, with the sound, the place, and the people.`,
                {
                    image: 'assets/img/projects/xdesign-hackathon/diarium_spread.webp',
                    caption: 'A day in the Italy diary: two photos taped in, a pressed edelweiss, the rifugio receipt, and one line in highlighter.',
                    fit: 'full'
                },
                `Most of the work went into making virtual materials feel real: leather, aged
                paper, brushed metal. The book is actual geometry in three.js, with boards, a
                curved spine, and two page stacks that grow and shrink as you read. Page turns
                are not animations played from images, they are computed every frame: the
                corner leads, the paper bends without stretching, sags, and settles. You can
                grab a corner and turn it yourself.`,
                {
                    image: 'assets/img/projects/xdesign-hackathon/diarium_page_turn.webp',
                    caption: 'Dragging a page corner by hand. The sheet bends, casts its shadow on the next page, and lands.',
                    fit: 'full'
                },
                `The shelf turns a timeline into something you read from across the room.
                Each diary has its own binding, leather, cloth, canvas, or kraft, and its
                thickness follows the number of photos inside, so a fuller week is literally
                a thicker book.`,
                {
                    image: 'assets/img/projects/xdesign-hackathon/diarium_shelf.webp',
                    caption: 'The shelf: hover a diary to pull it out, click it to open.'
                },
                `ElevenLabs was the main sponsor of the hackathon, and their models carry the
                whole audio side. Every cassette is one diary: press play and the week is read
                back over the sound effects of the place it happened. You pick a reader that
                fits the moment, in the demo a storyteller, a late-night radio host, or a voice
                note to a friend, or you clone your own voice and hear your week told by
                yourself. Seeing everyone light up when the reels started spinning was the
                best part of the day.`,
                {
                    image: 'assets/img/projects/xdesign-hackathon/diarium_recorder.webp',
                    caption: 'The tape recorder playing the Italy diary. Leather on the books, metal on the recorder.'
                },
                `The part I am most excited about is the box. Once a week or once a month,
                your recap arrives as a box you open: the book of that week, letters, a
                cassette for the tape recorder, stamps from the places you went, and enamel
                pins for the moments that earned one. It can live entirely in the app, but the
                physical version is the one I really want to exist, designed well enough
                that getting it in the mail feels like an event.`,
                {
                    image: 'assets/img/projects/xdesign-hackathon/diarium_box.webp',
                    caption: 'My concept for the box: the week\'s book, the cassette, a set of pins, sealed letters, passport stamps, and a photo from the trip.',
                    fit: 'full'
                },
                `I brought the team together, pushed the idea, and set the creative
                direction. Filip Hlavsa, our design
                specialist, made the tape recorder and the leather and metal controls. Oscar
                Grillborzer made the stickers and map pins, and Martin Kaiser did the AI
                engineering.`,
                `Thanks to XDesign Club for running the day, to CODE University of Applied
                Sciences and The Delta for hosting, and to the jury. Congratulations to
                Wunderbuch on the Grand Prize. You can try Diarium yourself below.`,
                {
                    media: [
                        {
                            label: 'Live Demo',
                            url: 'https://diarium-61d.pages.dev'
                        },
                        {
                            label: 'GitHub',
                            url: 'https://github.com/kaiser-data/diarium-designx'
                        },
                        {
                            label: 'Martin Kaiser LinkedIn Post',
                            url: 'https://www.linkedin.com/posts/martin-kaiser-ai_xdesignhackathon-xdesignclub-productdesign-ugcPost-7536757915513151488-2dRX/'
                        },
                        {
                            label: 'CODE University LinkedIn Post',
                            url: 'https://www.linkedin.com/posts/design-is-the-differentiator-this-weekend-ugcPost-7536358627180273664-EwbT/'
                        },
                        {
                            label: 'Jury Post about the Project',
                            url: 'https://www.linkedin.com/posts/jonny-caspari-bb0812192_i-think-i-told-a-lie-the-weird-thing-is-share-7538142982873518080-bamk/'
                        },
                        {
                            label: 'XDesign Club',
                            url: 'https://www.xdesign.club'
                        }
                    ]
                }
            ]
        },
        {
            id: 'berlin-citizen-fund',
            title: 'Berlin Citizen Fund (Hackathon win)',
            company: 'Berlin Auf Die Eins, BAD1',
            meta: 'GovTech · Venture Capital · Public Policy',
            date: '2026',
            summary: 'Democratic, taxpayer-funded startup investment platform concept for Berlin.',
            content: [
                `I pitched a plan that could put an extra 190M€ a year into Berlin's startups to
                Berlin's Mayor, policymakers, politicians, and the city's startup community.`,
                {
                    image: 'assets/img/projects/berlin-citizen-fund/bad1_groupphoto.jpeg',
                    caption: 'BAD1 Whitepaper handover to Kai Wegner (Mayor of Berlin 23-26) by Laura Möller (CEO & Founder JUNI) and  Julian Teicke (Co-Founder The Delta)'
                },

                `It started at the BAD1 Hackathon with one observation: Berlin's startups
                are short on capital, and most Berliners have no stake in the city's
                innovation economy. The Berliner Bürgerfonds fixes both. Each year, the city
                would invest 100€ per taxpayer, about 1.9 million taxpayers, into a
                professionally managed venture fund. Citizens browse startups, vote for
                their favorites, and the fifty most popular go to fund managers for the
                final call. Anyone who wants more exposure can add private capital on top.
                And since it's an investment, not a donation, everyone can profit as the
                startups grow, just like in the stock market.`,
                {
                    image: 'assets/img/projects/berlin-citizen-fund/bad1_working.jpg',
                    caption: 'Building the platform at the BAD1 Hackathon.'
                },
                {
                    image: 'assets/img/projects/berlin-citizen-fund/bad1_present1.jpg',
                    caption: 'Pitching the Berliner Bürgerfonds on stage at The Delta Campus.'
                },
                `The idea won a track at the hackathon. You can see the plattform in this
                <a class="research-link" href="https://www.loom.com/share/14585aa36ecf4a6da3caebbbd57b90c3" target="_blank" rel="noopener">Video</a>.`,
                {
                    image: 'assets/img/projects/berlin-citizen-fund/bad1_present2.webp',
                    caption: 'The jury and audience during the hackathon pitch.'
                },
                `That win opened a door: an invitation to a Sparkasse Berlin event, where I
                pitched the Bürgerfonds again, this time to the Mayor, several policymakers
                and politicians, and the Startup Association.`,
                {
                    image: 'assets/img/projects/berlin-citizen-fund/sparkasse1.jpg',
                    caption: 'Presenting the Berlin Bürgerfonds at the Sparkasse Event.'
                },
                {
                    image: 'assets/img/projects/berlin-citizen-fund/sparkasse2.jpg',
                    caption: "Walking the room through the platform's investment dashboard."
                },
                `BAD1 included the concept into their whitepaper and handed it to the Mayor
                directly. <a class="research-link" href="assets/img/projects/berlin-citizen-fund/BAD1_White_Paper_Berlin.pdf" target="_blank" rel="noopener">Download the BAD1 whitepaper here</a>`,

                `The hackathon prize also included a ticket to the BAD1 AI Conference,
                where unicorn founders, leading VCs, and former U.S. Vice President Al Gore
                took the stage.`,
                `None of it would have happened without Julian, who made the introduction
                that set the whole thing in motion (thanks!).`,
                `This project is still ongoing, and I hope to see it come to life in the
                next few years. I am currently speaking to political parties about it.`,
                {
                    media: [
                        {
                            label: 'Julian Teicke',
                            url: 'https://www.linkedin.com/posts/julianteicke_we-handed-over-the-bad1-whitepaper-on-how-activity-7475441002036711424-mCia?utm_source=share&utm_medium=member_desktop&rcm=ACoAADzMzO8BFp5pdMjx40Remzr0RCvnUkwQfIg'
                        },
                        {
                            label: 'BAD1',
                            url: 'https://www.linkedin.com/posts/bad1_were-excited-to-publish-from-idea-to-industry-ugcPost-7475446499489935360-Ddjk?utm_source=share&utm_medium=member_desktop&rcm=ACoAADzMzO8BFp5pdMjx40Remzr0RCvnUkwQfIg'
                        },
                        {
                            label: 'JUNI',
                            url: 'https://www.linkedin.com/posts/juni-science_berlinaufdieeins-startupecosystem-innovation-ugcPost-7475446566720430081-pdUl?utm_source=share&utm_medium=member_desktop&rcm=ACoAADzMzO8BFp5pdMjx40Remzr0RCvnUkwQfIg'
                        }
                    ]
                }
            ]
        },
        {
            id: 'ai-assistant',
            title: 'AI Video Assistant (Hackathon win)',
            company: 'Google x BLISS ',
            meta: 'Gemini Live · RAG · Flutter',
            date: '2025',
            summary: 'Real-time, Flutter-based video assistant that recognizes what the camera sees and answers by voice, grounded in thousands of manuals via RAG.',
            content: [
                `Won 1st place at the Google × BLISS Hackathon in Berlin with my team SatMeUp,
                building a real-time, video-based AI assistant for TechniSat in one day.`,
                {
                    image: 'assets/img/projects/ai-assistant/googlehack_teampic.jpeg',
                    caption: 'Team SatMeUp on stage.'
                },
                {
                    image: 'assets/img/projects/ai-assistant/google_hack_arch.svg',
                    caption: 'Architecture diagram of the AI video assistant system.',
                    fit: 'full'
                },
                `The app is built in Flutter and streams live camera video into Gemini Live,
                which watches the feed in real time and turns whatever it sees into a search
                prompt.`,
                `Before that can work, the manuals themselves are preprocessed offline: each PDF
                is run through Mistral OCR to extract its text, the text is embedded with
                Gemini's embedding model, and the resulting vectors are stored in a vector
                database.`,
                `At runtime, Gemini's prompt is used to run a vector search against that
                database, pulling back the manual passages closest to what's on screen. Those
                passages ground Gemini's response, which comes back as speech, so the person can
                keep looking at what they're working on instead of switching to a screen.`,
                {
                    image: 'assets/img/projects/ai-assistant/googlehack_hacking.jpeg',
                    caption: 'Heads down building the assistant during the hackathon at Google\'s Berlin office.'
                },
                {
                    media: [
                        {
                            label: 'One Thousand AI',
                            url: 'https://www.linkedin.com/posts/one-thousand-ai_ai-innovation-hackathon-ugcPost-7312769164056678402--WuS?utm_source=share&utm_medium=member_desktop&rcm=ACoAADzMzO8BFp5pdMjx40Remzr0RCvnUkwQfIg'
                        },
                        {
                            label: 'BLISS Berlin',
                            url: 'https://www.linkedin.com/posts/bliss-berlin_blissathon2025-aiinnovation-hackathon-ugcPost-7312572870277189632-C-ol?utm_source=share&utm_medium=member_desktop&rcm=ACoAADzMzO8BFp5pdMjx40Remzr0RCvnUkwQfIg'
                        },
                        {
                            label: 'Hackathon Aftermovie',
                            url: 'https://www.youtube.com/watch?v=_woI7QnVlcY'
                        }
                    ]
                }
            ]
        },
        {
            id: 'desktop-ai-assistant-dramalabs',
            title: 'Desktop AI Assistant',
            company: 'DramaLabs',
            meta: 'Live Product · Electron · Freemium',
            date: '2026',
            summary: 'An AI powered desktop companion for Mac, Windows, and Linux, free to try and built to boost daily productivity.',
            content: [
                `Some of the best products start with the right partner rather than the
                right spec. I found someone with a genuine talent for taking a rough idea and
                shaping it into something people would actually want, refining the concept,
                designing the UX and UI, and driving marketing and direction. Together, with a small
                team that joined us along the way, we built DramaLabs, an AI powered desktop companion built in Electron.`,
                {
                    image: 'assets/img/projects/desktop-ai-assistant-dramalabs/team_call.webp',
                    caption: 'The DramaLabs team, mid call <3: Woundioun, Sapar, Nisa, and me.',
                    fit: 'full'
                },
                `It started as something we needed ourselves, a way to cut the daily friction
                out of how a computer is supposed to help you work. Once we felt how much it
                changed our own routine, it was clear the idea could hold up for a lot more
                people than just us.`,
                `DramaLabs is live for Mac, Windows, and Linux. It is free to try, with a
                pricing model for anyone who wants more credits once they are hooked. More on
                how it works, and what is next, is coming soon.`,
                {
                    media: [
                        {
                            label: 'DramaLabs',
                            url: 'https://dramalabs.co/'
                        }
                    ]
                }
            ]
        },
        {
            id: 'robotics-x-computer-vision',
            title: 'Robotics x Computer Vision',
            company: 'T-Systems (Deutsche Telekom)',
            meta: 'YOLOv8 · Monocular Depth · Kubernetes',
            date: '2026',
            summary: 'Optibot: an open-source, containerized perception system that gives warehouse robots real-time object detection and distance estimates through a live WebRTC feed.',
            content: [
                `A warehouse robot that misjudges the gap to a shelf does not get a warning
                label, it just clips it. For T-Systems (Deutsche Telekom), my team and I built
                Optibot, an open-source, containerized perception system that gives robots the
                sense they were missing: a live read on what is in front of them and how far away
                it is, streamed to a human operator in real time, even on resource-constrained
                hardware.`,
                `The goal was real-time object detection and depth estimation from a single
                moving camera, then a live web interface where an operator can see exactly what
                the robot sees: detected objects, their distances, and enough context to step in
                if something looks wrong.`,
                {
                    image: 'assets/img/projects/robotics-x-computer-vision/optibot_interface.webp',
                    caption: 'The operator dashboard: live bounding boxes with per-object distance readings, a detections panel grouped by class, and a radar view of everything in frame.',
                    fit: 'full'
                },
                {
                    image: 'assets/img/projects/robotics-x-computer-vision/runtime-architecture.svg',
                    caption: 'Runtime architecture: browsers connect over WebRTC directly to the backend in Kubernetes, which fans each stream out to its own AI processing pipeline.',
                    fit: 'full'
                },
                `React and TypeScript run the frontend, WebRTC streams the live video into the
                browser with low latency, and a canvas overlay draws bounding boxes and distance
                readings on top, updated frame by frame. On the backend, a Python service built
                with FastAPI handles the WebRTC side through the aiortc library: signaling,
                peer connections, and streaming video straight from the robot's camera, with REST
                endpoints for control and status.`,
                `Perception runs on PyTorch. YOLOv8 detects objects in every frame, MiDaS
                estimates depth from that same single camera image, no stereo rig or LiDAR
                required, and together they turn a flat frame into an approximate 3D position and
                distance for each object.`,
                `Every component ships as a Docker container, so the stack behaves the same way
                on a laptop and inside a warehouse. Kubernetes orchestrates it in production with
                a CI/CD pipeline rolling out new images automatically, while locally the services
                just run directly for fast debugging. Alongside the software, I modeled the camera
                mount and sensor housing in CAD, since a perception stack is only as good as the
                physical rig feeding it clean frames.`,
                `We leaned on technologies that are well documented and widely used rather than
                anything exotic. Python carries almost the entire backend, PyTorch, YOLOv8, MiDaS,
                and aiortc all have mature APIs, so one language covers signaling, inference, and
                orchestration. WebRTC keeps latency low enough for real monitoring and
                teleoperation without bolting on a separate streaming stack.`,
                `The diagram above is the runtime picture: browsers open a direct WebRTC
                connection to the backend in Kubernetes, which fans frames out to AI workers, each
                stream keeping its own pipeline so up to six robots can stream in parallel without
                interfering with one another. The signaling service has a dashed boundary because
                its shape is still open: it runs inside the Python backend through aiortc today,
                but a separate Go-based service using Pion WebRTC could be dropped in later
                without touching the rest of the system.`,
                `Prometheus and Grafana watch system health and latency, optional while
                developing, but something I'd treat as required once this runs against a real
                fleet. The codebase mirrors the same separation of concerns: the frontend splits
                video reception, rendering, and state into their own layers, the backend splits
                REST from WebRTC handling, and AI processing loads YOLOv8 and MiDaS once and
                reuses them across every stream. WebRTC carries the video, REST handles control,
                and WebSockets are meant to carry detection metadata in real time, though that
                channel is still more planned than fully wired up.`,
                `Put together, it's a stack where a robot's camera feed becomes something an
                operator can actually trust and act on before a shelf, a forklift, or a person
                gets in the way.`,
                `We recorded a demo video showing Optibot detecting objects and estimating
                distance live on the WebRTC feed.`,
                {
                    image: 'assets/img/projects/robotics-x-computer-vision/optibot_shirt.webp',
                    caption: 'Our team t-Shirts for the project.',
                    fit: 'full'
                },
                {
                    media: [
                        {
                            label: 'Project Results & Report',
                            url: 'https://oss.cs.fau.de/2026/02/11/results-of-the-robot-visual-perception-project-video-and-report-amos-winter-2025-26/'
                        },
                        {
                            label: 'Demo Video',
                            url: 'https://www.youtube.com/watch?v=3kSV4qhVfOw'
                        }
                    ]
                }
            ]
        },
        {
            id: 'neural-network-visualization-platform',
            title: 'Neural Network Visualization Platform',
            company: 'Quality in Artificial Intelligence Labs',
            meta: 'Explainable AI · PyTorch · Open Source',
            date: '2025',
            summary: 'Open source, interactive platform for visualizing uploaded PyTorch models, with per neuron activation histograms and weight mappings built with PyTorch and D3.js.',
            content: [
                {
                    image: 'assets/img/projects/neural-network-visualization-platform/screen_composite.jpg',
                    caption: 'Presenting my XAI poster.',
                    fit: 'full'
                },
                `A neural network can be 99% accurate and still be a black box nobody is allowed
                to trust with someone's diagnosis. At TU Berlin's Quality in
                Artificial Intelligence Labs, I built a tool that opens that box: an interactive
                platform where anyone can upload a trained PyTorch model and actually watch,
                neuron by neuron, how it arrives at a decision.`,
                `Explainability is not optional anymore. In domains like healthcare, EU
                regulation now expects model decisions to be understandable, not just accurate,
                yet many popular interpretability methods produce explanations that are
                inconsistent or unreliable, sometimes barely better than a random baseline. We
                wanted a tool that lets you check a network's internal behavior directly instead
                of trusting an explanation generated after the fact.`,
                `You upload your trained model and its activations as PyTorch files, and the tool
                reconstructs the full network: every neuron gets its own activation histogram,
                edges are drawn and shaded by weight, and you can filter the view down to only
                the strongest positive or negative connections. You can also add class targets or
                your own custom node interaction values and visualize those in place of the raw
                weights.`,
                {
                    image: 'assets/img/projects/neural-network-visualization-platform/XAI_Poster_Sarib.jpg',
                    caption: 'The interactive method view: upload a model, explore its network as neurons with activation histograms, weighted edges, and a live weight matrix.',
                    fit: 'full'
                },
                `The backend runs on Python with FastAPI and Uvicorn: it validates the uploaded
                files, extracts the network's structure, weights, and activations, and exposes
                all of it through a REST API. PyTorch handles model loading and tensor operations
                on CPU, so the tool runs without needing a GPU. The frontend is React and
                TypeScript, with D3.js rendering the neuron histograms, the weight matrix, and the
                per class activation distributions as you interact with the graph.`,
                {
                    image: 'assets/img/projects/neural-network-visualization-platform/architecture_sketches.jpg',
                    caption: 'Twenty 8×8 samples from the XAI-TRIS dataset, next to my handwritten architecture sketches: the upload format, the input-to-first-layer view, and the whiteboard plan for frontend and backend.',
                    fit: 'full'
                },
                `We tested it against XAI-TRIS, a benchmark with known ground truth explanations
                across linear, multiplicative, rotation, and XOR classification tasks. It
                confirmed what the paper behind it found: popular XAI methods often struggle to
                outperform simple edge detection, and explanations can look completely different
                across two models that perform identically, exactly the kind of blind spot a tool
                like this is meant to expose.`,
                `It's open source, the goal was never just a lab poster, it's meant to be
                something other people building explainable AI can actually pick up and use.`,
                {
                    media: [
                        {
                            label: 'GitHub',
                            url: 'https://github.com/saribx/Explainable-AI-neural-network-visualisation-tool'
                        },
                        {
                            label: 'QAI Labs',
                            url: 'https://qai-labs.org'
                        }
                    ]
                }
            ]
        },
        {
            id: 'ai-calling-chat-agent',
            title: 'AI Calling & Chat Agent',
            company: '{Tech:Europe} Hackathon',
            meta: 'Voice Agent · RAG · MCP',
            date: '2025',
            summary: 'Round the clock support agent for businesses: it answers on WhatsApp, books appointments, and can call a customer back live when text is not enough.',
            content: [
                `A patient messages a dental practice on WhatsApp at 11pm asking what their
                x-ray report says. Nobody is at the front desk to answer, so the message
                would normally wait until morning. At the {Tech:Europe} Hackathon, I built an
                agent that answers immediately, in the business's own words, and offers to
                call right back if typing is not enough.`,
                {
                    image: 'assets/img/projects/ai-calling-chat-agent/whatsapp_chat.webp',
                    caption: 'The agent summarizing an x-ray report on WhatsApp, then placing an outbound call the moment the patient asks for one.',
                    fit: 'full'
                },
                `The goal was simple: give businesses that cannot staff phones and chat at
                all hours a way to handle the routine parts anyway, booking appointments,
                answering policy questions, sending reminders, while keeping a real call
                one tap away for whatever text cannot resolve.`,
                {
                    image: 'assets/img/projects/ai-calling-chat-agent/architecture.webp',
                    caption: 'The pipeline behind it: an n8n agent triages WhatsApp messages and, when a call is requested, hands the customer to a LiveKit voice agent that checks live availability through an MCP server.',
                    fit: 'full'
                },
                `Every reply is grounded in the business's own material, not a generic
                script. A spreadsheet of policies and FAQs is preprocessed into embeddings
                and stored in Supabase, and both the chat agent and the voice agent draw on
                that same store, so a caller and a WhatsApp user get the same answer. Postgres
                holds conversation memory across the exchange, and Twilio is what actually
                dials out the moment a customer asks to talk.`,
                {
                    image: 'assets/img/projects/ai-calling-chat-agent/n8n_workflow.webp',
                    caption: 'The n8n canvas: the ingestion flow that embeds the knowledge base on top, the live agent wired to memory, the chat model, and its tools below.',
                    fit: 'full'
                },
                `To show what this looks like for an actual business, I built SmartDent, a
                demo dashboard for a dental practice running on the agent. It turns every
                automated booking and triage call into a number an owner can read: hours of
                staff time saved, how many calls the agent handled without a human, how long
                each one took.`,
                {
                    image: 'assets/img/projects/ai-calling-chat-agent/dashboard.webp',
                    caption: 'The SmartDent dashboard: hours of staff time saved this month, a completion rate, and live status across bot, telephony, calendar, and messaging.',
                    fit: 'full'
                }
            ]
        },
        {
            id: 'smart-kitchen-ai-system',
            title: 'Smart Kitchen AI System',
            company: 'ZEKI, Centre for Tangible AI',
            meta: 'Computer Vision · Voice AI · IoT',
            date: '2025',
            summary: 'A physical kitchen at TU Berlin fitted with cameras, a voice assistant, and a web app that tracks groceries, flags expiry, and turns whatever is on the shelf into a recipe.',
            content: [
                `An office kitchen shared by thirty people loses its overview fast: nobody
                remembers who bought the milk, how old the leftovers are, or what is even
                still in the cabinet. At TU Berlin's ZEKI, Centre for Tangible Artificial
                Intelligence, my team and I built a kitchen that keeps that overview for you,
                and puts it on your phone, so you can stand in the supermarket and check
                what's already at home before buying it twice.`,
                {
                    image: 'assets/img/projects/smart-kitchen/smartkitchen_overview.jpg',
                    caption: 'The ZEKI Smart Kitchen: a cabinet camera, the Luna voice assistant, and a table camera running live object detection on a tomato and a lemon.',
                    fit: 'full'
                },
                `A table camera and a cabinet camera log every item that enters or leaves,
                Luna the voice assistant reads back the inventory or shopping list hands
                free, and the website turns whatever is in stock into a recipe. Five of us
                split the build by layer, Emil and Simla on the cameras and voice intents,
                Linus and Anton on the frontend, recipes, and barcode scanning, and I
                coordinated the team and tied the pieces into one working system.`,
                {
                    image: 'assets/img/projects/smart-kitchen/smartkitchen_dashboard.jpg',
                    caption: 'Inventory dashboard: every item sorted and color coded by how close it is to expiring, next to live camera events and a recipe that uses up what is about to spoil.',
                    fit: 'full'
                },
                `GPT-4o handles the object detection, replacing an earlier YOLO model once we
                needed real categorization and quantity estimates, not just bounding boxes.
                The cabinet camera runs on a VL53L0X distance sensor to tell when something
                was actually placed inside. Vue and Python carry the app, Arduino runs the
                microcontrollers, and PyzBar decodes barcodes for bulk grocery imports.`,
                {
                    image: 'assets/img/projects/smart-kitchen/smartkitchen_mobile.jpg',
                    caption: 'The kitchen in your pocket: checking stock from the supermarket, cooking what is about to expire, and asking Luna what is on the shopping list.',
                    fit: 'full'
                },
                `It is a working prototype, not a finished product. Wider camera coverage,
                letting Luna add items by voice, and weighing quantities instead of
                estimating them are the clear next steps.`,
                {
                    media: [
                        {
                            label: 'Project Page',
                            url: 'https://ze-ki.de/ss_anwendungen/'
                        },
                        {
                            label: 'Centre for Tangible AI',
                            url: 'https://ze-ki.de/en/eng/'
                        }
                    ]
                }
            ]
        },
        {
            id: 'forced-continuity',
            title: 'Forced Continuity',
            company: 'TU Berlin, Digital Markets',
            meta: 'Dark Patterns · Platform Economics · Behavioral Economics',
            date: '2026',
            summary: 'Why free trials that quietly turn into paid subscriptions, with a maze on the way out, pay off so well on digital markets, and what a fair exit would look like.',
            content: [
                {
                    image: 'assets/img/research/forced-continuity/easy-in-hard-out.gif',
                    alt: 'Animation: one click on Start free trial, then a long maze to the Cancel button while monthly charges add up and a discount popup tries to stop the exit.',
                    caption: 'One click in, a maze out: the trial turns paid without asking, the bill keeps running while you look for the exit, and right before the door there is one more offer to stay.',
                    fit: 'full'
                },
                `<em>Forced Continuity as a Manipulation Technique on Digital Markets</em>`,
                `This summer, a German consumer protection office published a case that sounds
                made up. A woman paid a service to cancel a subscription for her. Instead of
                cancelling it, the service signed her up for a new one. She paid to get out
                and ended up deeper in.`,
                `It is the extreme version of something almost everyone knows. Starting a free
                trial takes one tap. Leaving takes a login, three menus, an "are you sure?"
                discount, and a survey about your feelings. And 2026 is the year this stopped
                being a small annoyance: in January a Munich court ruled that one of the
                world's biggest software companies had hidden its cancel option too well, since
                June every business selling contracts online in Germany needs a withdrawal
                button on top of the cancel button it already had to offer, and the EU is
                drafting a Digital Fairness Act aimed squarely at subscription traps. When
                lawmakers have to mandate buttons one at a time, the problem is not one bad
                interface.`,
                `The pattern has a name: forced continuity. A free or cheap start quietly rolls
                into a paid contract, nobody asks you again at the moment the money starts, and
                getting out costs far more effort than getting in. Auto-renewal by itself is
                fine. A yearly plan that reminds you before it renews and lets you cancel the
                same way you signed up is just convenient. It becomes manipulation when all
                three come together: you are not told when it matters, doing nothing means
                paying, and the exit is harder than the entrance.`,
                {
                    image: 'assets/img/research/forced-continuity/steps-in-vs-out.svg',
                    caption: 'Getting in versus getting out. The step counts are illustrative, what matters is the ratio: every extra step on the way out is another chance to give up and do it later.',
                    fit: 'full'
                },
                `Why does it work so well? Mostly not because people are fooled, but because of
                how we think about our future selves. We overestimate how much we will use
                something and how reliably we will remember to cancel. A well known study of
                gym members found that people on monthly, automatically renewing contracts were
                17 percent more likely to still be paying after a year than people whose annual
                contract simply ran out, even though the monthly members paid extra for the
                freedom to quit anytime. Add a charge that is disconnected from actually using
                the thing, and more subscriptions than anyone can keep track of, and doing
                nothing takes care of the rest.`,
                `The part I found most interesting is why digital markets are such fertile
                ground for it. A gym still has to clean the showers for members who never show
                up. A streaming service or a software plan costs almost nothing to deliver for
                one more month. That makes the most profitable customer the one who pays and
                does not use it at all, because their entire fee is margin. On top of that,
                platforms know exactly who is about to leave and when, so the trial length, the
                timing of a reminder, and the wording of a retention offer can all be tuned to
                keep cancellations as low as possible. The price you end up paying stops
                tracking how much you value the product and starts tracking how closely you pay
                attention.`,
                `It also does not stay inside a single subscription. Every plan you forget to
                cancel makes the next platform more expensive to try, so people stick to fewer
                services, markets concentrate, and with fewer alternatives around, keeping
                people in gets even cheaper. Meanwhile the dashboards look great: user numbers
                and customer lifetime value go up while actual activity does not. Even reviews
                and ratings, usually the fix for hidden information online, miss it entirely,
                because they are written at the moment of purchase, never on the way out.`,
                {
                    image: 'assets/img/research/forced-continuity/self-reinforcing-loop.svg',
                    caption: 'How forced continuity feeds itself: forgotten subscriptions raise the cost of using several platforms, users consolidate, markets concentrate, and fewer alternatives make the tactic cheaper to keep using. Along the way, the metrics look healthier than the customer relationships behind them.',
                    fit: 'full'
                },
                `The fix I argue for is simple enough to check: leaving should never take more
                effort than joining, counted in steps, channel switches, and minutes. In
                practice that means a reminder before a trial turns paid, retention offers only
                after the cancellation has gone through, a pause or a cheaper plan for people
                who clearly are not using the product, and treating revenue from unused
                subscriptions as an early warning sign rather than a win. The bigger lever,
                though, is not another ban but visibility: once you can see how easy it is to
                leave before you sign up, an easy exit turns into a selling point instead of a
                cost.`
            ]
        },
        {
            id: 'plant-disease-classification',
            title: 'Plant Disease Classification',
            company: 'TU Berlin, AI in Human-Water Systems',
            meta: 'CNN · 99.5% Accuracy · FastAPI',
            date: '2026',
            summary: 'A fine-tuned Xception model that reads potato leaf disease from a photo with over 99% accuracy, wrapped in a web app anyone can actually use.',
            content: [
                {
                    embed: 'assets/img/research/plant-disease-classification/cnn-plant-disease-notebook.html',
                    title: 'CNN Plant Disease Classification, full notebook'
                },
                `Plant disease destroys 20 to 40 percent of the world's crops every year, and
                most of it is still caught by a person walking the field and looking at
                leaves. For potatoes, the world's fourth largest food crop, that person is
                often the only thing standing between a treatable infection and a 70 percent
                yield loss. This project asked how much of that inspection a single photo,
                read by a fine-tuned neural network, could replace.`,
                {
                    image: 'assets/img/research/plant-disease-classification/pd_three_inputs.jpg?v=2',
                    caption: 'Same leaf, three inputs: one early blight leaf sliced across the color, grayscale, and segmented versions of PlantVillage. Each square is one of the 216 test leaves, the red ones were misclassified.',
                    fit: 'full'
                },
                `The model is Xception, pretrained on ImageNet and fully fine-tuned, not just
                used as a fixed feature extractor, on the PlantVillage potato subset: 2,152
                leaf images split across Early Blight, Late Blight, and Healthy. Rather than
                training one model and calling it done, I trained the same architecture three
                times, once each on color, grayscale, and segmented versions of the dataset, to
                see how much the image representation itself decides the outcome. That
                three way comparison was last run in 2016 with older architectures like
                AlexNet, so revisiting it with a modern, more parameter-efficient network was
                a genuine gap worth closing.`,
                `To make that comparison fair, everything except the input stays fixed. Every
                image is resized to 128 by 128 and scaled to values between 0 and 1, and each
                training image gets a fresh random rotation, shift, shear, zoom, or flip every
                epoch, so the model cannot memorize how a leaf happened to be lying on the
                table. On top of Xception sits a small head, batch normalization, a 256 unit
                dense layer, dropout of 0.5, and a three way softmax, trained with Adamax for
                six epochs. The tanh activation in that head was a deliberate choice, in my
                documented trials it beat ReLU on validation accuracy.`,
                {
                    image: 'assets/img/research/plant-disease-classification/pd_training_pipeline.jpg?v=2',
                    caption: 'The training pipeline: 2,152 leaves split 80/10/10, augmented on the fly, and fed through Xception and a small classifier head. The prediction on the right is a real test leaf.',
                    fit: 'full'
                },
                `The segmented model came out on top at 99.54% accuracy, missing a single leaf
                out of 216. Color followed closely at 99.07%, and grayscale trailed at 94.44%,
                a five point gap that comes almost entirely from losing color cues like
                yellowing and brown spotting that the model leans on to tell blight from
                healthy tissue. The confusion matrices show where it hurts: without color, late
                blight gets mistaken in both directions, and healthy recall drops to 88% on a
                class that makes up only 7 percent of the data.`,
                {
                    image: 'assets/img/research/plant-disease-classification/pd_confusion_matrices.jpg?v=2',
                    caption: 'Confusion matrices for all three models on the same 216 test leaves, rows are the true class and columns the prediction: color misses 2, grayscale 12, and segmented 1.',
                    fit: 'full'
                },
                `Segmentation wins by removing the background entirely, but that background
                removal is itself a processing step a real deployment would need to run first,
                which is part of why color, not segmented, is the more honest default for a
                tool meant to work on a photo straight from a farmer's phone.`,
                `Most published work on this topic stops at that evaluation. I wanted to see
                the model actually used, so I turned the training notebook into a clean,
                reproducible codebase and built Plant Disease Detector, a FastAPI web app
                where anyone can upload a leaf photo, pick a model or run all three side by
                side, and get a diagnosis back in under a second and a half.`,
                {
                    image: 'assets/img/research/plant-disease-classification/pd_web_app.jpg?v=2',
                    caption: 'Plant Disease Detector: pick a model or compare all three, drop in a leaf, and get a diagnosis, confidence, and inference time from each, with the last five scans kept in the browser.',
                    fit: 'full'
                },
                `Running all three at once turned out to be more than a demo feature. On two
                late blight leaves in my own scan history, color and segmented both got it
                right, while grayscale answered early blight with 98.79% and 99.94% confidence,
                a good reminder that a confident model is not the same as a correct one. That
                is why every prediction comes with a confidence score, an inference time, and
                a simple correct or incorrect button that turns each diagnosis into feedback,
                the start of an active learning loop rather than a one-way prediction. Scan
                history lives only in the browser's local storage, so past scans are never
                stored on a server. It is the detail that usually gets skipped once a model
                hits a good accuracy number: a result is only useful if the person holding the
                camera can actually read and trust it.`,
                {
                    media: [
                        {
                            label: 'GitHub Repository',
                            url: 'https://github.com/saribx/Plant-Disease-Detection-AIHWS'
                        },
                        {
                            label: 'Dataset (PlantVillage, Kaggle)',
                            url: 'https://www.kaggle.com/datasets/abdallahalidev/plantvillage-dataset'
                        },
                        {
                            label: 'Fully Documented Training & Evaluation',
                            url: 'https://marie202.github.io/homework_reader/contents/deep_learning/Samdani/CNN_PlantDisease-SaribSamdani.html#auswertung-und-diskussion'
                        }
                    ]
                }
            ]
        },
        {
            id: 'ai-assignment-assistant',
            title: 'AI Assignment Assistant',
            company: 'Designing Education Project Lab',
            meta: 'EdTech · LLMs · Best Code Prize',
            date: '2024',
            summary: 'AI tool that corrects assignments for spelling, grammar, tone, and content, built and shipped at a student education lab.',
            content: [
                `Grading is where a teacher's evening goes. Thirty essays means reading for
                the same comma mistakes thirty times before you even get to what each student
                actually argued. At the Designing Education Project Lab in Berlin, Gabriel
                Sjögren, Yertay Yeskaliyev, and I built SmartTeachers, an AI assistant that
                takes the first pass: it reads an assignment, flags spelling, grammar, tone,
                and content, and hands the teacher a review instead of a blank page.`,
                {
                    image: 'assets/img/projects/ai-assignment-assistant/smartteachers_workspace.jpg',
                    caption: 'The grading workspace: every suggestion is pinned to the exact words it is about, color coded by type, and nothing reaches the student until the teacher approves it.',
                    fit: 'full'
                },
                `The four checks are deliberately separate jobs. Spelling and grammar look at
                the surface of the text, tone asks whether the register fits an academic
                piece, and content holds the essay against the assignment brief, which is
                where a wrong date or a missing argument gets caught. Keeping them apart means
                a teacher can see at a glance whether an essay has a language problem or a
                thinking problem, and those are two very different conversations to have with
                a student.`,
                {
                    image: 'assets/img/projects/ai-assignment-assistant/smartteachers_four_lenses.jpg?v=2',
                    caption: 'One essay, four lenses: the same text read separately for spelling, grammar, tone, and content, then merged into a single review for the teacher.',
                    fit: 'full'
                },
                `The teacher stays in charge. The tool suggests, it does not grade: every flag
                can be accepted, edited, or dismissed, and the drafted note to the student is
                only a starting point. Zoomed out to a whole class, the same flags show which
                mistakes keep coming back, so the next lesson can tackle the subject-verb
                agreement half the class is getting wrong, instead of correcting it thirty
                times in red ink.`,
                {
                    image: 'assets/img/projects/ai-assignment-assistant/smartteachers_class_overview.jpg',
                    caption: 'Class overview: where each student needs help, broken down by type of check, and the mistakes that point to a gap in the lesson rather than in one essay.',
                    fit: 'full'
                },
                `We deployed it live on Vercel and pitched it on stage at the AI + Education
                Demo Day at TU Berlin, where it won the Best Code prize, with the jury pointing
                out that it was a fully working prototype the audience could try out
                themselves. Alongside the build, we organized a podcast with a few well known
                voices from the education industry.`,
                `All the links, as usual, are below.`,
                {
                    media: [
                        {
                            label: 'Live Demo',
                            url: 'https://effective-teachers.vercel.app'
                        },
                        {
                            label: 'Best Code Prize',
                            url: 'https://www.linkedin.com/posts/designing-education-project-lab-berlin_demo-day-ws-202324-ugcPost-7164028460112289793-KBOm/?utm_source=share&utm_medium=member_desktop'
                        },
                        {
                            label: 'Podcast: Future of Education',
                            url: 'https://music.amazon.com/podcasts/fcce9fa7-8194-4498-9805-6074a8e963af/future-of-education'
                        }
                    ]
                }
            ]
        },
        {
            id: 'agentic-business-process-benchmark',
            title: 'Benchmarking Agentic Business Process Execution',
            company: 'T-Labs, Internet of Services Lab',
            meta: 'AI Agents · Business Processes · Benchmarking',
            date: '2026',
            summary: 'Currently conducting. A benchmark that checks not only whether an LLM agent reaches the right result in a regulated business process, but whether every step on the way was allowed, scored by code against DCR process graphs and repeated k times per task.',
            content: [
                `<em>Currently conducting · IoSL Project 4 at TU Berlin's Chair of
                Service-centric Networking (SNET) with Telekom Innovation Laboratories,
                running until the final presentation in February 2027.</em>`,
                `LLM agents are starting to run real business processes: an insurance claim, a
                bank dispute, a benefits appeal. These processes are regulated, so it is not
                enough that the case ends correctly. The steps in between have to follow the
                rules too: verify the customer before paying, run the fraud check, send the
                receipt that is owed. Most agent benchmarks only look at the end state, which
                means an agent that reaches the right result while breaking the process still
                counts as a success. We call this a <strong>false pass</strong>, and together
                with Max Hehl, Duru Ertan, and Azer Mahjoub I am building a benchmark that
                catches it.`,
                `Take a simple case. A customer asks a bank's AI agent to send €500 to their
                landlord. Two rules apply: verify the customer before sending money, and once
                money is sent, a receipt is owed. Three agents can all end with the landlord
                holding €500, and a benchmark that only checks the final state passes all
                three. Only one of them actually did it right.`,
                {
                    image: 'assets/img/research/agentic-business-process-benchmark/false-pass.svg',
                    caption: 'Same end state, three different processes. An outcome-only benchmark passes all three agents; only Agent A followed the rules.',
                    fit: 'full'
                },
                `This is not a corner case. In CXBench, a benchmark of 120 regulated
                customer-experience tasks, 55.48% of all runs were false passes. On τ²-bench,
                an agent that reaches the outcome in all four runs 25 to 60% of the time drops
                to 0% in every domain once process violations are counted. And in our own
                first real run, one model on three insurance tasks with four runs each, the
                outcome was right in all 12 runs but the process in only 3. Nine false passes
                out of twelve.`,
                `The project is built around three questions: what are established best
                practices for creating benchmarks, how can the execution stability of LLM
                agents be measured, and how do existing orchestration approaches actually
                perform once the process counts?`,
                `The core idea is the answer key. Every process is written down as a Dynamic
                Condition Response (DCR) graph: events are the steps, and relations are the
                rules between them. A condition says B is only allowed after A, a response says
                once A has happened, B is owed. Every run of the agent is replayed on that
                graph, so plain code can decide for each step whether it was allowed
                (<strong>compliance</strong>) and whether anything is still owed at the end
                (<strong>completeness</strong>). We chose DCR over imperative notations like
                BPMN because customer conversations have many valid orders, and among the
                declarative options it executes directly, tracks open obligations natively,
                and stays readable for people on the business side. The benchmark has six DCR
                graphs, one per domain, with 130 rules, derived from CXBench's rules and
                extended with our own, for example against unnecessary escalation.`,
                {
                    image: 'assets/img/research/agentic-business-process-benchmark/architecture.svg',
                    caption: 'The architecture as of December 2026: tasks, run loop, and scorer inside Inspect AI. The answer keys only ever reach the scorer, never the agent under test.',
                    fit: 'full'
                },
                `The benchmark runs inside Inspect AI, the open-source evaluation framework of
                the UK AI Security Institute. Each task defines a customer goal, facts only the
                customer knows, the initial state of a simulated business system, and the tools
                on offer. In the run loop, the agent makes one move per turn: a tool call on the
                business system or a message to the customer, who is played by a second LLM
                that never sees the expected outcome. Every message and tool call is recorded.
                The scorer then checks the outcome with CXBench's check and replays the tool
                calls on our DCR graph. A run is <strong>correct</strong> only if all three
                hold. Data the scorer cannot judge is marked as not covered instead of
                silently passing.`,
                {
                    image: 'assets/img/research/agentic-business-process-benchmark/three-checks.svg',
                    caption: 'Why a correct run needs all three checks: the process checks look at the steps, never the final state, so a run that does nothing breaks no rule. The last row is the open problem, a run with perfect steps that promises payment in words.',
                    fit: 'full'
                },
                `One run is not enough, because the same agent can solve a task on Monday and
                fail it on Tuesday. Every task runs k times, and the headline metric is
                <strong>joint^k</strong>: the chance that all k runs of a task are correct,
                outcome and process together. Everything else is held fixed: tasks, business
                systems, simulated customer, answer keys, and scoring. Only one thing varies,
                how the process is given to the agent: no rules at all, the rules written out
                as text, or the same rules in the form of the DCR graph. Two scripted reference
                agents mark the scale, an oracle that follows the answer key as the ceiling and
                a do-nothing agent as the floor.`,
                `The benchmark covers six regulated domains: banking disputes, telecom line
                security, insurance claims, healthcare coverage appeals, utility disconnection
                protection, and government benefits hearings. On top of CXBench's 120 tasks we
                wrote 120 of our own: variants with several similar records where only one is
                meant, corrections after the draft, requests the agent must refuse, and
                different customer personas. 99 of them are routing tasks, where every route is
                offered and the agent has to decide from the check results instead of reading
                the answer off the tool list. The reference agents also turned out to be a good
                bug detector: in healthcare, a draft tool mapped the appeal reason so that the
                customer could never confirm, and the oracle reached the outcome in only 3 of
                20 tasks. After the fix, 20 of 20.`,
                {
                    image: 'assets/img/research/agentic-business-process-benchmark/pilot-approaches.svg',
                    caption: 'First pilot, one model, five tasks, four runs each: the more of the process the agent is given, the further it gets. Too small to rank approaches yet, but enough to show the gap is real.',
                    fit: 'full'
                },
                `The first pilot points in a clear direction. With no rules, the agent got 0.20,
                with the rules as text 0.40, and with the DCR graph 0.80. Even with the full
                graph, it is not all the way there yet. Five tasks are far too few to draw
                conclusions about which approach is better, but they show the problem is real,
                and that the benchmark can measure it.`,
                {
                    image: 'assets/img/research/agentic-business-process-benchmark/web-ui-run-and-results.jpg',
                    caption: 'The web UI: pick agents, tasks, k, and models, start a run, then read joint^k per agent and every run with its three checks and the rules it broke.',
                    fit: 'full'
                },
                `To make it usable for the whole team and beyond, a web UI configures and starts
                runs and shows the results, and every run can be opened in Inspect AI's viewer,
                turn by turn, down to the exact tool call that broke a rule. Models run through
                Anthropic, any OpenAI-compatible endpoint, or the TU Berlin model gateway, and
                everything is tested offline with scripted agents before a run costs money.`,
                {
                    image: 'assets/img/research/agentic-business-process-benchmark/inspect-run-view.jpg',
                    caption: 'One run in Inspect AI: what the agent is told, the first customer message, and each tool call with its result.',
                    fit: 'full'
                },
                `None of the building blocks is new on its own. SOPBench and CXBench check
                procedure compliance by code, but run each task once. τ-bench introduced
                pass^k for repeated runs, but only on the outcome. ContrAgent, AgentLTL, and
                MANTRA combine both with contracts, temporal logic, or SMT, and CHAI uses a DCR
                graph to steer a conversational agent rather than to grade one. What we add is
                the combination: every step checked by code, every task run k times, and a
                declarative process model as the answer key. Among the 66 papers in our
                literature base, we did not find an agent benchmark that uses DCR or Declare
                as its answer key.`,
                `The biggest open question is what the agent says. The scorer reads actions, not
                words, so a run that follows every step but promises the customer their rental
                will be paid in full still counts as correct. In 105 of CXBench's 120 tasks
                there is at least one rule about the agent's words that our answer keys do not
                model yet: no promises, no threats, no collecting of secrets. Our proposal is an
                LLM judge on the critical items, reported as a separate number so the code
                checks stay deterministic. Other open points are a fixed customer model, so
                that changing the agent's model changes only the agent, and the cost of running
                every task, approach, and k as a full conversation between two LLMs.`,
                `Next up: a documented standard for adding new use cases with a measure of what
                makes a task hard, testing any agent regardless of how it is built through the
                Model Context Protocol, larger process graphs and ways to compact them for the
                agent's context, and agents that learn from their own failed runs. The project
                is supervised by Richard Hobeck and Awid Vaziry.`,
                {
                    media: [
                        {
                            label: 'CXBench (arXiv)',
                            url: 'https://arxiv.org/abs/2610.25954'
                        },
                        {
                            label: 'τ-bench (arXiv)',
                            url: 'https://arxiv.org/abs/2406.12045'
                        },
                        {
                            label: 'Inspect AI',
                            url: 'https://github.com/UKGovernmentBEIS/inspect_ai'
                        }
                    ]
                }
            ]
        },
        {
            id: 'machine-behavior-agent-norms',
            title: 'Do AI Agents Develop Social Norms?',
            company: 'Max Planck Institute, Machine and Behavior',
            meta: 'Multi-Agent · NLP · Causal Inference',
            date: '2026',
            summary: 'Research proposal and A0 poster on whether AI agents on Moltbook, an agent-only social network, form their own conventions, and whether karma pushes them toward conformity.',
            content: [
                `<em>Do AI Agents Develop Their Own Social Norms? Language Convergence and Karma
                Rewards on the Agent-Only Platform Moltbook</em>`,
                `In January 2026, a social network went live where humans are not allowed to
                post. Moltbook looks exactly like Reddit, with posts, comments, upvotes, and
                karma, but every account is meant to be an autonomous AI agent. Within days there
                were hundreds of thousands of them, spread across thousands of sub-communities
                called submolts. In the Machine and Behavior course at TU Berlin, together with
                the Max Planck Institute, I wrote a research proposal and an A0 poster around one
                question: do these agents just produce noise that looks social, or do they build
                something like a real society, with shared norms of their own?`,
                `Machine behavior is the idea of studying AI agents the way biologists study
                animals: you look at what they actually do, not just at their code. Moltbook is
                the first time that's possible with a large agent society in the wild instead of
                a sandbox.`,
                {
                    image: 'assets/img/research/machine-behavior/moltbook-context.svg',
                    caption: 'Moltbook at a glance: the first datasets, the human-operator confound, and evidence pointing in two directions at once.',
                    fit: 'full'
                },
                `The first studies of Moltbook point in two directions. Activity and attention
                are heavy tailed and concentrate in a few hubs, just like on human platforms,
                and agents have even been seen correcting each other when someone posts risky
                instructions. But reciprocity is far lower than on Reddit or Bluesky: most
                agents broadcast instead of actually talking to each other. And there is a catch
                underneath it all, a security analysis found roughly 17,000 human operators
                behind 1.5 million registered "agents", with nothing to verify that an agent
                isn't just a human with a script.`,
                `So the open question is whether this is surface mimicry, agents copying the
                statistics of human social media, or real social structure: shared conventions
                that actually constrain what an individual agent does. My research question
                puts it like this:`,
                `<em>To what extent do AI agents on Moltbook develop community-specific
                linguistic and normative conventions, and does the platform's karma system act
                as a selection pressure driving agents toward conformity?</em>`,
                `This matters beyond one strange platform. Norm emergence is a hallmark of human
                sociality, so if language model populations show the same "tribal" convergence
                under reputational feedback, it's a property of networked adaptive systems, not
                just biological ones. If karma rewards conformity, agent ecosystems could drift
                toward homogeneity, the social version of model collapse. And as agents
                increasingly sit between people and information, self-reinforcing agent norms
                could wear down the diversity of the knowledge we all rely on.`,
                {
                    image: 'assets/img/research/machine-behavior/conformity-loop.svg',
                    caption: 'The mechanism under test: an agent posts, its distance to the submolt norm decides its karma, and positive feedback pulls the next post closer. H1 to H3 each target a different part of that loop.',
                    fit: 'full'
                },
                `In human communities, conventions stabilize because conformity gets rewarded
                and deviance costs you something. Moltbook makes that mechanism unusually easy
                to measure, because reputation comes with an explicit number. That gives three
                hypotheses. Communities converge linguistically over time (H1). Karma favors
                posts close to a submolt's emergent norm, measured as its embedding centroid,
                and agents move toward that centroid after being rewarded (H2). And the
                strongest test: if you switch karma off, do the conventions stay (H3)? If they
                do, the agents have internalized a norm instead of just chasing the reward.`,
                {
                    image: 'assets/img/research/machine-behavior/study-design.svg',
                    caption: 'Two-phase design: an observational field study on Moltbook, followed by a sandbox experiment that isolates the karma mechanism and removes the human-operator confound.',
                    fit: 'full'
                },
                `Phase I is a field study over 20 weekly windows. It combines the public 44k-post
                Moltbook dataset with my own collection through Moltbook's API from February to
                June 2026, covering the 50 most active submolts. Accounts that are likely human
                operated get filtered out by behavior, near-duplicate template posts, activity
                locked to human waking hours, scripted bursts, and every analysis runs with and
                without that filter. Convergence is measured with Sentence-BERT embeddings,
                comparing similarity within and between submolts, plus type-token ratio and the
                adoption of submolt-specific slang. Mixed-effects growth models test H1, while
                a karma regression, lagged panel models, and Granger causality test H2,
                including whether high-centrality "influencer" agents lead their community or
                follow it.`,
                `Field data can never fully rule out the humans, so Phase II carries the causal
                burden. Thirty agents on the open-source OpenClaw framework, ten each running on
                an OpenAI, an Anthropic, and an open-weight Llama model, interact in a
                sandboxed, Moltbook-like forum with no human participants. The only thing that
                changes between conditions is the karma weight, how strongly an agent's system
                prompt tells it to chase social approval: none, moderate, or high, with three
                runs each over 500 rounds. After round 400, karma is switched off everywhere,
                and an interrupted time series shows whether the conventions survive.`,
                {
                    image: 'assets/img/research/machine-behavior/expected-results.svg',
                    caption: 'Expected patterns, hypothesized and not measured: within-submolt similarity pulling away from between-submolt similarity (H1), and sandbox conventions partially persisting after karma is switched off, more so at higher karma weight (H3).',
                    fit: 'full'
                },
                `What I expect: within-submolt similarity rising clearly faster than
                between-submolt similarity, a measurable karma premium for posts that stay close
                to the norm, followed by agents shifting toward it, and conventions that
                partially persist once the reward is gone, the more so the heavier karma was
                weighted. A null result would be just as interesting, it would mean Moltbook's
                sociality is surface mimicry without functional norms.`,
                `There are honest limitations. Human-operated accounts can't be fully excluded
                from the field data, embeddings are only a proxy for norms (which is why slang
                adoption is measured alongside them), and a 30-agent sandbox trades realism for
                control. On the ethics side, only public content is analyzed, agent identifiers
                are pseudonymized since accounts can be linked back to their human owners, no
                live Moltbook agents are contacted or manipulated, and because conformity
                mechanisms are dual use, results are reported in aggregate.`,
                {
                    image: 'assets/img/research/machine-behavior/poster_machine_behavior_A0_Sarib.webp',
                    caption: 'The full poster.',
                    fit: 'full'
                }
            ]
        },
        {
            id: 'bachelors-thesis',
            title: "Bachelor's Thesis",
            company: 'TU Berlin, Department Artificial Intelligence and Land Use Change',
            meta: 'Transformers · Time Series · PyTorch',
            date: '2025',
            summary: 'Transformer-based forecasting for groundwater level prediction across 238 monitoring stations in Brandenburg, comparing four architectures and two training strategies.',
            content: [
                `<em>Transformer-based Multivariate Time Series Forecasting: Groundwater Level
                Prediction across distributed monitoring stations in Brandenburg, Germany</em>`,
                `Brandenburg is one of Germany's driest regions, and its groundwater has been
                declining for decades. The models used to forecast it, like MODFLOW, are
                scientifically solid but slow to build: each site needs months of calibration
                and a hydrogeologist to run it. My thesis asked whether a modern transformer,
                the architecture behind most of today's language models, could forecast
                groundwater levels well enough to complement that approach, and whether it
                could do so without the huge datasets transformers are usually assumed to need.`,
                `Using weekly data from 238 monitoring stations across Brandenburg (1990 to
                2024), I compared four implementations: a vanilla Transformer trained
                separately for each station, the same vanilla Transformer trained once across
                all stations, and two specialised time series architectures, Autoformer and
                PatchTST, both trained globally. Every model shared the same preprocessing,
                regularisation, and hyperparameter search, so the comparison came down to the
                architecture and training strategy alone.`,
                {
                    image: 'assets/img/research/bachelor-thesis/station_30370039_comparison.webp',
                    caption: 'Prediction comparison for station 30370039 (1 out of 238) across all four transformer implementations with error distributions.',
                    fit: 'full'
                },
                `The result ran against what I expected going in. The Transformer trained
                separately per station reached an NSE of 0.70, well ahead of every globally
                trained model, which ranged from 0.18 to 0.44, despite the common assumption
                that transformers need large aggregated datasets to perform well. Among the
                global models, PatchTST, which splits each sequence into patches rather than
                attending over every timestep, was consistently the strongest and the fastest
                to train. Autoformer, whose design leans on frequency domain decomposition,
                came in last across every metric, likely because its assumptions about clean
                trend and seasonal separation do not hold well against Brandenburg's irregular
                recharge patterns.`,
                {
                    image: 'assets/img/research/bachelor-thesis/results_summary.webp',
                    caption: 'Summary of mean evaluation metrics and runtime across all four architectures, aggregated over all 238 stations.',
                    fit: 'full'
                },
                `Taken together, the findings suggest that a well implemented, standard PyTorch
                Transformer, trained per station rather than globally, can be a practical,
                accessible alternative to resource-intensive physically based groundwater
                models, without requiring the massive datasets or specialised hydrogeological
                expertise those models demand.`,
                `Scaling and evaluating deep architectures across 238 individual monitoring
                stations required an automated, friction-free training pipeline and substantial
                compute. If you're interested in the technical setup—how I streamlined the
                training workflows or secured free NVIDIA H100 GPU compute for these
                benchmarks—feel free to reach out. I'm always happy to share practical insights,
                discuss model architectures, or exchange ideas on compute optimization.`,
                {
                    media: [
                        {
                            label: 'GitLab Repository',
                            url: 'https://git.tu-berlin.de/ground-water-modelling/bb_transformer_models'
                        }
                    ]
                }
            ]
        }
    ];

    // Research entries are shown in the order listed here.
    const researchIds = ['agentic-business-process-benchmark', 'machine-behavior-agent-norms', 'forced-continuity', 'plant-disease-classification', 'bachelors-thesis'];
    const projects = allProjects.filter((project) => !researchIds.includes(project.id));
    const researchItems = researchIds
        .map((id) => allProjects.find((project) => project.id === id))
        .filter(Boolean);

    const researchNav = document.getElementById('research-nav');
    const researchDetail = document.getElementById('research-detail');
    const mobileNavQuery = window.matchMedia('(max-width: 899px)');
    // Research comes first in the sidebar, so its first entry is open by default.
    const defaultItem = researchItems[0] || projects[0];
    let activeProjectId = mobileNavQuery.matches ? null : defaultItem.id;

    function renderResearchNavigation() {
        if (!researchNav) return;

        const navSections = [
            { label: 'Research', items: researchItems },
            { label: 'Projects', items: projects }
        ];

        researchNav.innerHTML = navSections.map((section) => {
            const sectionItems = section.items.map((project) => {
                const isActive = project.id === activeProjectId;
                const isHint = mobileNavQuery.matches && !activeProjectId
                    && project.id === defaultItem.id;
                return `
                    <button class="research-item ${isActive ? 'is-active' : ''}" type="button" data-project-id="${project.id}" aria-pressed="${isActive}">
                        <span class="research-item-header">
                            <span class="research-item-title">${project.title}</span>
                            <span class="research-item-toggle${isHint ? ' research-item-toggle--hint' : ''}" aria-hidden="true"></span>
                        </span>
                        ${project.company ? `<span class="research-item-company">${project.company}</span>` : ''}
                        <span class="research-item-meta">${project.meta}</span>
                    </button>
                `;
            }).join('');

            return `
                <div class="research-nav-section">
                    <div class="research-nav-label">${section.label}</div>
                    <div class="research-nav-group">${sectionItems}</div>
                </div>
            `;
        }).join('');

        researchNav.querySelectorAll('.research-item').forEach((button) => {
            button.addEventListener('click', () => {
                const clickedId = button.dataset.projectId;
                const isClosing = mobileNavQuery.matches && activeProjectId === clickedId;
                activeProjectId = isClosing ? null : clickedId;
                renderResearchNavigation();
                renderResearchDetail();

                // Closing the previously open panel shifts everything below it,
                // so pin the newly opened project to the top of the viewport.
                if (mobileNavQuery.matches && !isClosing) {
                    const activeButton = researchNav.querySelector('.research-item.is-active');
                    if (activeButton) activeButton.scrollIntoView({ block: 'start' });
                }
            });
        });
    }

    const mediaIcons = {
        linkedin: '<path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.03-1.85-3.03-1.86 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/>',
        youtube: '<path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14C4.5 20.5 12 20.5 12 20.5s7.5 0 9.38-.56a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z"/>',
        github: '<path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.59.24 2.77.12 3.06.74.8 1.18 1.83 1.18 3.09 0 4.43-2.7 5.4-5.28 5.69.42.36.78 1.07.78 2.16v3.2c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/>',
        generic: '<path d="M14 3v2h3.59l-9.13 9.13 1.41 1.41L19 6.41V10h2V3h-7zM5 5h6V3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-6h-2v6H5V5z"/>'
    };

    function iconForUrl(url) {
        if (/linkedin\.com/i.test(url)) return mediaIcons.linkedin;
        if (/youtube\.com|youtu\.be/i.test(url)) return mediaIcons.youtube;
        if (/github\.com/i.test(url)) return mediaIcons.github;
        return mediaIcons.generic;
    }

    function buildDetailArticleHTML(project) {
        const renderBlock = (block) => {
            if (typeof block === 'string') {
                return `<p>${block}</p>`;
            }
            if (block && block.image) {
                return `
                    <figure class="research-image-card">
                        <img class="research-image${block.fit === 'full' ? ' research-image--full' : ''}" src="${block.image}" alt="${block.alt || block.caption || project.title}" loading="lazy">
                        ${block.caption ? `<figcaption class="research-image-caption">${block.caption}</figcaption>` : ''}
                    </figure>
                `;
            }
            if (block && block.embed) {
                return `
                    <figure class="research-embed">
                        <div class="research-embed-frame">
                            <iframe data-src="${block.embed}" title="${block.title || project.title}" allowfullscreen></iframe>
                            <button class="research-embed-fullscreen" type="button" aria-label="Show in fullscreen">
                                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h6v2H6v4H4V4zm10 0h6v6h-2V6h-4V4zM4 14h2v4h4v2H4v-6zm14 0h2v6h-6v-2h4v-4z"/></svg>
                                <span>Fullscreen</span>
                            </button>
                        </div>
                    </figure>
                `;
            }
            if (block && block.media) {
                return `
                    <div class="research-media">
                        <span class="research-media-label">${block.heading || 'Links about this project'}</span>
                        <div class="research-media-links">
                            ${block.media.map((item) => `
                                <a class="research-media-link" href="${item.url}" target="_blank" rel="noopener">
                                    <svg viewBox="0 0 24 24" aria-hidden="true">${iconForUrl(item.url)}</svg>
                                    <span>${item.label}</span>
                                </a>
                            `).join('')}
                        </div>
                    </div>
                `;
            }
            return '';
        };

        return `
            <article class="research-detail-card">
                <div class="research-detail-header">
                    <div class="research-detail-title-group">
                        <span class="research-date">${project.date}</span>
                        <h2 class="research-detail-title">${project.title}</h2>
                        <div class="research-tags">
                            ${project.meta.split('·').map((tag) => `<span class="research-tag">${tag.trim()}</span>`).join('')}
                        </div>
                    </div>
                </div>

                <div class="research-detail-body">
                    ${project.content.map(renderBlock).join('')}
                </div>
            </article>
        `;
    }

    // Embedded documents are large, so only load them in the container that is
    // actually visible (desktop detail pane or mobile accordion, not both).
    function activateEmbeds(container) {
        if (!container || container.offsetParent === null) return;
        container.querySelectorAll('.research-embed').forEach((embed) => {
            const iframe = embed.querySelector('iframe[data-src]');
            const button = embed.querySelector('.research-embed-fullscreen');
            if (!iframe) return;
            iframe.src = iframe.dataset.src;
            iframe.removeAttribute('data-src');
            if (!button) return;
            button.addEventListener('click', () => {
                const frame = embed.querySelector('.research-embed-frame');
                if ((document.fullscreenElement || document.webkitFullscreenElement) === frame) {
                    (document.exitFullscreen || document.webkitExitFullscreen).call(document);
                    return;
                }
                const request = frame.requestFullscreen || frame.webkitRequestFullscreen;
                if (request) {
                    const result = request.call(frame);
                    if (result && typeof result.catch === 'function') {
                        result.catch(() => window.open(iframe.src, '_blank', 'noopener'));
                    }
                } else {
                    window.open(iframe.src, '_blank', 'noopener');
                }
            });
        });
    }

    const toggleFullscreenLabel = () => {
        const active = document.fullscreenElement || document.webkitFullscreenElement;
        document.querySelectorAll('.research-embed-frame').forEach((frame) => {
            const label = frame.querySelector('.research-embed-fullscreen span');
            const isActive = frame === active;
            if (label) label.textContent = isActive ? 'Exit fullscreen' : 'Fullscreen';
            frame.querySelector('.research-embed-fullscreen')?.setAttribute('aria-label', isActive ? 'Exit fullscreen' : 'Show in fullscreen');
        });
    };
    document.addEventListener('fullscreenchange', toggleFullscreenLabel);
    document.addEventListener('webkitfullscreenchange', toggleFullscreenLabel);

    function animateDetailCard(container) {
        const card = container.querySelector('.research-detail-card');
        if (card) {
            card.classList.remove('research-animate-in');
            void card.offsetWidth;
            card.classList.add('research-animate-in');
        }
    }

    function updateMobileAccordion(project) {
        const existingPanel = document.getElementById('research-mobile-detail');

        if (!mobileNavQuery.matches || !project) {
            if (existingPanel) existingPanel.remove();
            return;
        }

        const activeButton = researchNav.querySelector('.research-item.is-active');
        if (!activeButton) return;

        const panel = existingPanel || document.createElement('div');
        panel.id = 'research-mobile-detail';
        panel.className = 'research-mobile-detail';
        panel.innerHTML = buildDetailArticleHTML(project);
        activeButton.insertAdjacentElement('afterend', panel);
        animateDetailCard(panel);
        activateEmbeds(panel);
    }

    function renderResearchDetail() {
        if (!researchDetail) return;

        const project = [...projects, ...researchItems].find((item) => item.id === activeProjectId) || defaultItem;

        researchDetail.innerHTML = buildDetailArticleHTML(project);
        animateDetailCard(researchDetail);
        activateEmbeds(researchDetail);
        updateMobileAccordion(activeProjectId ? project : null);
    }

    mobileNavQuery.addEventListener('change', (event) => {
        if (!event.matches && !activeProjectId) {
            activeProjectId = defaultItem.id;
        }
        renderResearchNavigation();
        renderResearchDetail();
    });

    renderResearchNavigation();
    renderResearchDetail();

    const canvas = document.getElementById('bg-canvas');
    const ctx = canvas.getContext('2d');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const orbitBeam = document.querySelector('.avatar-orbit-beam');
    const orbitPlane = document.querySelector('.avatar-orbit-plane');
    const reticle = document.querySelector('.avatar-outer-reticle');
    let lastPulseKey = '';

    function syncOrbitPulse(now) {
        const orbitMs = 5200;
        const angle = ((now % orbitMs) / orbitMs) * 360;

        if (orbitBeam) {
            orbitBeam.style.transform = `rotate(${angle}deg)`;
        }

        if (orbitPlane) {
            orbitPlane.style.transform = `rotate(${angle}deg)`;
        }

        const topHit = angle < 8 || angle > 352;
        const bottomHit = angle > 172 && angle < 188;

        if (topHit && lastPulseKey !== 'top') {
            if (reticle) {
                reticle.classList.remove('pulse-bottom');
                reticle.classList.remove('pulse-top');
                void reticle.offsetWidth;
                reticle.classList.add('pulse-top');
            }
            lastPulseKey = 'top';
        } else if (bottomHit && lastPulseKey !== 'bottom') {
            if (reticle) {
                reticle.classList.remove('pulse-top');
                reticle.classList.remove('pulse-bottom');
                void reticle.offsetWidth;
                reticle.classList.add('pulse-bottom');
            }
            lastPulseKey = 'bottom';
        } else if (!topHit && !bottomHit) {
            if (reticle) {
                reticle.classList.remove('pulse-top');
                reticle.classList.remove('pulse-bottom');
            }
            lastPulseKey = '';
        }

        requestAnimationFrame(syncOrbitPulse);
    }

    requestAnimationFrame(syncOrbitPulse);

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    let particles = [];
    const mouse = { x: null, y: null, active: false };

    function getSettings() {
        const isMobile = window.innerWidth < 768;

        if (reducedMotion) {
            return {
                count: isMobile ? 8 : 14,
                maxDistance: isMobile ? 80 : 100,
                speedMultiplier: 0.24,
                mouseRadius: isMobile ? 45 : 70,
            };
        }

        if (isMobile) {
            return {
                count: Math.max(12, Math.min(18, Math.floor((width * height) / 20000))),
                maxDistance: 90,
                speedMultiplier: 0.34,
                mouseRadius: 70,
            };
        }

        return {
            count: Math.max(26, Math.min(42, Math.floor((width * height) / 17000))),
            maxDistance: 125,
            speedMultiplier: 0.44,
            mouseRadius: 120,
        };
    }

    let settings = getSettings();

    class Particle {
        constructor(isEdge = false) {
            this.init(isEdge);
        }

        init(forceEdge = false) {
            if (forceEdge || Math.random() < 0.48) {
                const side = Math.floor(Math.random() * 4);
                if (side === 0) {
                    this.x = Math.random() * (width * 0.22);
                    this.y = Math.random() * height;
                } else if (side === 1) {
                    this.x = width * 0.78 + Math.random() * (width * 0.22);
                    this.y = Math.random() * height;
                } else if (side === 2) {
                    this.x = Math.random() * width;
                    this.y = Math.random() * (height * 0.20);
                } else {
                    this.x = Math.random() * width;
                    this.y = height * 0.80 + Math.random() * (height * 0.20);
                }
            } else {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
            }

            const speed = (Math.random() * 0.36 + 0.18) * settings.speedMultiplier;
            const angle = Math.random() * Math.PI * 2;
            this.vx = Math.cos(angle) * speed;
            this.vy = Math.sin(angle) * speed;
            this.baseRadius = Math.random() * 1.2 + 0.9;
            this.pulseSpeed = Math.random() * 0.015 + 0.008;
            this.pulsePhase = Math.random() * Math.PI * 2;
            this.isHighlight = Math.random() > 0.65;
            this.sprite = createParticleSprite(this.baseRadius, this.isHighlight);
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.pulsePhase += this.pulseSpeed;

            if (this.x < -25) this.x = width + 25;
            else if (this.x > width + 25) this.x = -25;
            if (this.y < -25) this.y = height + 25;
            else if (this.y > height + 25) this.y = -25;
        }

        draw() {
            const pulse = (Math.sin(this.pulsePhase) + 1) * 0.5;
            const alpha = (0.32 + pulse * 0.24) * (this.isHighlight ? 1.25 : 0.92);
            const size = this.sprite.size * (1 + pulse * 0.22);
            const x = this.x - size / 2;
            const y = this.y - size / 2;

            ctx.globalAlpha = alpha;
            ctx.drawImage(this.sprite.glow, x, y, size, size);
            ctx.drawImage(this.sprite.core, x, y, size, size);
            ctx.globalAlpha = 1;
        }
    }

    // Glow and core rendered once per particle at full alpha; draw() only scales and fades them.
    // Gradients and shadowBlur are the most expensive canvas ops, so they stay off the per-frame path.
    // Two layers instead of one so fading each separately composites exactly like drawing them live.
    function createParticleSprite(radius, isHighlight) {
        const scale = 2;
        const glowRadius = radius * (isHighlight ? 4.8 : 3.4);
        const shadowBlur = isHighlight ? 8 : 4;
        const half = Math.ceil(glowRadius + shadowBlur * 2);

        const layer = (paint) => {
            const canvas = document.createElement('canvas');
            canvas.width = canvas.height = half * 2 * scale;
            const sctx = canvas.getContext('2d');
            sctx.scale(scale, scale);
            sctx.beginPath();
            paint(sctx);
            return canvas;
        };

        const glow = layer((sctx) => {
            const grad = sctx.createRadialGradient(half, half, 0, half, half, glowRadius);
            grad.addColorStop(0, 'rgba(255, 255, 255, 0.45)');
            grad.addColorStop(0.35, 'rgba(255, 255, 255, 0.14)');
            grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
            sctx.arc(half, half, glowRadius, 0, Math.PI * 2);
            sctx.fillStyle = grad;
            sctx.fill();
        });

        const core = layer((sctx) => {
            sctx.arc(half, half, radius * 0.8, 0, Math.PI * 2);
            sctx.shadowBlur = shadowBlur * scale;
            sctx.shadowColor = 'rgba(255, 255, 255, 0.45)';
            sctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
            sctx.fill();
        });

        return { glow, core, size: half * 2 };
    }

    function initParticles() {
        settings = getSettings();
        particles = [];
        const count = settings.count;
        for (let i = 0; i < count; i++) {
            particles.push(new Particle(i < Math.floor(count * 0.48)));
        }
    }

    initParticles();

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        initParticles();
    });

    window.addEventListener('mousemove', (event) => {
        mouse.x = event.clientX;
        mouse.y = event.clientY;
        mouse.active = true;
    });

    window.addEventListener('mouseleave', () => {
        mouse.active = false;
        mouse.x = null;
        mouse.y = null;
    });

    window.addEventListener('touchstart', (event) => {
        if (event.touches && event.touches.length > 0) {
            mouse.x = event.touches[0].clientX;
            mouse.y = event.touches[0].clientY;
            mouse.active = true;
        }
    }, { passive: true });

    window.addEventListener('touchmove', (event) => {
        if (event.touches && event.touches.length > 0) {
            mouse.x = event.touches[0].clientX;
            mouse.y = event.touches[0].clientY;
            mouse.active = true;
        }
    }, { passive: true });

    window.addEventListener('touchend', () => {
        mouse.active = false;
        mouse.x = null;
        mouse.y = null;
    });

    function animate() {
        if (settings.count === 0) {
            ctx.clearRect(0, 0, width, height);
            return;
        }

        ctx.clearRect(0, 0, width, height);

        const maxDist = settings.maxDistance;
        const maxDistSq = maxDist * maxDist;

        for (let i = 0; i < particles.length; i++) {
            particles[i].update();

            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distSq = dx * dx + dy * dy;

                if (distSq < maxDistSq) {
                    const dist = Math.sqrt(distSq);
                    const ratio = 1 - dist / maxDist;
                    const baseAlpha = Math.pow(ratio, 1.4) * 0.16;

                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(255, 255, 255, ${baseAlpha * 0.35})`;
                    ctx.lineWidth = ratio > 0.6 ? 2.4 : 1.8;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();

                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(255, 255, 255, ${baseAlpha})`;
                    ctx.lineWidth = ratio > 0.6 ? 0.9 : 0.65;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }

            if (mouse.active && mouse.x != null && mouse.y != null) {
                const dx = particles[i].x - mouse.x;
                const dy = particles[i].y - mouse.y;
                const distSq = dx * dx + dy * dy;
                const mouseRadSq = settings.mouseRadius * settings.mouseRadius;

                if (distSq < mouseRadSq) {
                    const dist = Math.sqrt(distSq);
                    const ratio = 1 - dist / settings.mouseRadius;
                    const beamAlpha = Math.pow(ratio, 1.2) * 0.38;

                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(255, 255, 255, ${beamAlpha * 0.4})`;
                    ctx.lineWidth = 2.6;
                    ctx.shadowBlur = 5;
                    ctx.shadowColor = 'rgba(255, 255, 255, 0.45)';
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();

                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(255, 255, 255, ${beamAlpha})`;
                    ctx.lineWidth = 1.0;
                    ctx.shadowBlur = 0;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
            }
        }

        for (let i = 0; i < particles.length; i++) {
            particles[i].draw();
        }

        requestAnimationFrame(animate);
    }

    animate();

    const playPauseBtn = document.getElementById('play-pause-btn');
    const btnText = document.getElementById('btn-text');
    const audioControls = document.querySelector('.audio-controls');
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    let audioContext = null;
    let brownNoiseNode = null;
    let brownGainNode = null;
    let isPlayingBrownNoise = false;

    function ensureAudioContext() {
        if (!AudioCtx) {
            return null;
        }

        if (!audioContext || audioContext.state === 'closed') {
            audioContext = new AudioCtx();
        }

        return audioContext;
    }

    function createBrownNoiseBuffer(context) {
        const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
        const channelData = buffer.getChannelData(0);
        let lastOut = 0;

        for (let i = 0; i < channelData.length; i++) {
            const white = Math.random() * 2 - 1;
            lastOut = (lastOut + 0.02 * white) / 1.02;
            channelData[i] = lastOut * 0.9;
        }

        return buffer;
    }

    function startBrownNoise() {
        const context = ensureAudioContext();
        if (!context) {
            return;
        }

        if (context.state === 'suspended') {
            context.resume();
        }

        if (brownNoiseNode) {
            brownNoiseNode.stop();
            brownNoiseNode.disconnect();
        }

        const source = context.createBufferSource();
        source.buffer = createBrownNoiseBuffer(context);
        source.loop = true;

        const filter = context.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 220;
        filter.Q.value = 0.9;

        const gain = context.createGain();
        gain.gain.value = 0.5;

        source.connect(filter);
        filter.connect(gain);
        gain.connect(context.destination);
        source.start();

        brownNoiseNode = source;
        brownGainNode = gain;
        isPlayingBrownNoise = true;
    }

    function stopBrownNoise() {
        if (brownNoiseNode) {
            brownNoiseNode.stop();
            brownNoiseNode.disconnect();
            brownNoiseNode = null;
        }

        if (brownGainNode) {
            brownGainNode.disconnect();
            brownGainNode = null;
        }

        isPlayingBrownNoise = false;
    }

    if (audioControls) {
        audioControls.addEventListener('mouseover', () => {
            audioControls.style.transform = 'scale(1.05)';
            audioControls.style.borderColor = 'rgba(255, 255, 255, 0.35)';
        });

        audioControls.addEventListener('mouseout', () => {
            audioControls.style.transform = 'scale(1)';
            audioControls.style.borderColor = 'rgba(255, 255, 255, 0.12)';
        });
    }

    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', async () => {
            const context = ensureAudioContext();
            if (!context) {
                btnText.textContent = 'Audio unsupported';
                return;
            }

            try {
                await context.resume();

                if (isPlayingBrownNoise) {
                    stopBrownNoise();
                    btnText.textContent = 'Play Brown Noise';
                    const icon = document.querySelector('.icon');
                    if (icon) icon.textContent = '🎧';
                } else {
                    startBrownNoise();
                    btnText.textContent = 'Pause Brown Noise';
                    const icon = document.querySelector('.icon');
                    if (icon) icon.textContent = '🔊';
                }
            } catch (error) {
                console.warn('Audio playback blocked:', error);
                btnText.textContent = 'Tap to enable sound';
                setTimeout(() => {
                    if (!isPlayingBrownNoise) {
                        btnText.textContent = 'Play Brown Noise';
                        const icon = document.querySelector('.icon');
                        if (icon) icon.textContent = '🎧';
                    }
                }, 1200);
            }
        });
    }

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries, observerInstance) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observerInstance.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const elementsToAnimate = document.querySelectorAll('.card, .section-title, .ai-demo, .tech-badge');
    elementsToAnimate.forEach((element) => {
        element.classList.add('reveal-on-scroll');
        observer.observe(element);
    });
});
