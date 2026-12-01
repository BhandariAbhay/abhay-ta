export type Device = {
  name: string
  type: string
  summary: string
  specs: string[]
  brochure?: string // e.g. '/brochures/essl/x990.pdf'
  image?: string // e.g. '/products/essl/x990.jpg'
}

export type DeviceCategory = {
  brand: string // the brand id from lib/products.ts, e.g. 'essl'
  slug: string // used in the web address
  title: string // must match the product name on the brand page
  description: string
  devices: Device[]
}

export const deviceCategories: DeviceCategory[] = [
  {
    brand: 'essl',
    slug: 'fingerprint-devices',
    title: 'Fingerprint devices',
    description:
      'Fingerprint terminals for attendance and door access, with a brochure for each model.',
    devices: [
      {
        name: 'X990',
        type: 'Attendance and access control',
        summary:
          'Standalone fingerprint time attendance and access control with a 3-inch colour display and built-in proximity card reader.',
        specs: [
          '10,000 fingerprints and 10,000 cards',
          '1,00,000 transactions',
          'TCP/IP and USB, optional Wi-Fi and GPRS',
          'Works with eTimeTracklite desktop and web',
        ],
        brochure: '/brochures/essl/x990.pdf',
        image: '/products/essl/x990.jpg',
      },
      {
        name: 'F22',
        type: 'Attendance and access control',
        summary:
          'Ultra thin fingerprint attendance and access control terminal with built-in Wi-Fi, a colour screen and a keypad.',
        specs: [
          '3,000 fingerprints and 5,000 cards',
          '30,000 records',
          'Wi-Fi, TCP/IP and RS485',
          'Identification in under 0.5 seconds',
        ],
        brochure: '/brochures/essl/f22.pdf',
        image: '/products/essl/f22.jpg',
      },
      {
        name: 'K30 Pro',
        type: 'Attendance and access control',
        summary:
          'Fingerprint time attendance with access control, a 2.8-inch screen and built-in battery backup.',
        specs: [
          '2,000 users, fingerprints and cards',
          '1,00,000 transactions',
          'TCP/IP and USB-host',
          'Works with eTimeTracklite desktop and web',
        ],
        brochure: '/brochures/essl/k30-pro.pdf',
        image: '/products/essl/k30-pro.jpg',
      },
      {
        name: 'K90 Pro',
        type: 'Attendance and access control',
        summary:
          'Compact fingerprint time attendance with access control and built-in battery backup.',
        specs: [
          '800 fingerprints and 800 cards',
          '80,000 transactions',
          'TCP/IP and USB-host',
          'Works with eTimeTracklite desktop, web and cloud',
        ],
        brochure: '/brochures/essl/k90-pro.pdf',
        image: '/products/essl/k90-pro.jpg',
      },
      {
        name: 'X7',
        type: 'Access control',
        summary:
          'Fingerprint access control with a keypad and card reading, with connections for the door lock and sensors.',
        specs: [
          '500 fingerprints and 500 cards',
          'Password, fingerprint, card or a combination',
          'Connects to a 3rd party electric lock, exit button, door sensor, alarm and bell',
          '12V DC, 3A power supply',
        ],
        brochure: '/brochures/essl/x7.pdf',
        image: '/products/essl/x7.jpg',
      },
      {
        name: 'FR1200',
        type: 'Exit reader',
        summary:
          'Fingerprint exit reader, used together with an access control terminal on the other side of the door.',
        specs: [
          'Optical fingerprint sensor',
          'RS485 connection',
          'Optional Prox, Mifare or HID card reader',
          'Buzzer voice prompt',
        ],
        brochure: '/brochures/essl/fr1200.pdf',
        image: '/products/essl/fr1200.jpg',
      },
      {
        name: 'eSSL9500',
        type: 'USB scanner',
        summary:
          'USB fingerprint scanner for enrolment and software use, with an SDK available for development.',
        specs: [
          '500 dpi optical sensor with a 2-megapixel CMOS camera',
          'USB 2.0 connection',
          'Works in strong sunlight and with dry, wet or rough fingers',
          'Live fingerprint detection',
        ],
        brochure: '/brochures/essl/essl9500.pdf',
        image: '/products/essl/essl9500.jpg',
      },
    ],
  },
  {
    brand: 'essl',
    slug: 'face-fingerprint-devices',
    title: 'Face + Fingerprint devices',
    description:
      'Terminals that read both face and fingerprint for attendance and door access, with a brochure for each model.',
    devices: [
      {
        name: 'MB20',
        type: 'Face + fingerprint',
        summary:
          'Multi-biometric time attendance and access control with face, fingerprint, RFID and password verification.',
        specs: [
          '500 faces and 2,000 fingerprints',
          '1,000 users and 50,000 transactions',
          'TCP/IP and USB-host',
          'Identification in under 1 second',
        ],
        brochure: '/brochures/essl/mb20.pdf',
        image: '/products/essl/mb20.jpg',
      },
      {
        name: 'MB160',
        type: 'Face + fingerprint',
        summary:
          'Multi-biometric time attendance and access control with a 2.8-inch screen and a camera for photo ID.',
        specs: [
          '1,500 faces, 2,000 fingerprints and 2,000 ID cards',
          '1,00,000 transactions',
          'TCP/IP and USB-host, optional GPRS',
          'Verification in 0.5 seconds or less',
        ],
        brochure: '/brochures/essl/mb160.pdf',
        image: '/products/essl/mb160.jpg',
      },
      {
        name: 'SilkBio-101TC',
        type: 'Face + fingerprint',
        summary:
          'Multi-biometric attendance and access control with a touch keypad, fake face detection and a built-in backup battery.',
        specs: [
          '2,000 faces, 3,000 fingerprints and 3,000 ID cards',
          '1,00,000 transactions',
          'TCP/IP and USB-host, optional Wi-Fi',
          'Built-in 2000 mAh backup battery',
        ],
        brochure: '/brochures/essl/silkbio-101tc.pdf',
        image: '/products/essl/silkbio-101tc.jpg',
      },
      {
        name: 'SFace900',
        type: 'Face + fingerprint',
        summary:
          'Multi-biometric attendance and access control with a 4.3-inch touch screen and detection of a real face versus a photo.',
        specs: [
          '3,000 faces, 4,000 fingerprints and 10,000 cards',
          '1,00,000 logs',
          'TCP/IP and USB host',
          'Optional Wi-Fi, 3G and 2000 mAh backup battery',
        ],
        brochure: '/brochures/essl/sface900.pdf',
        image: '/products/essl/sface900.jpg',
      },
      {
        name: 'uFace-302',
        type: 'Face + fingerprint',
        summary:
          'Multi-biometric attendance and access control with a 4.3-inch touch screen, real face versus photo detection and chip encryption for the firmware.',
        specs: [
          '3,000 faces, 4,000 fingerprints and 10,000 ID cards',
          '1,00,000 transactions',
          'TCP/IP, RS232/485 and USB host',
          'Optional Wi-Fi, 3G, Mifare card and battery backup',
        ],
        brochure: '/brochures/essl/uface-302.pdf',
        image: '/products/essl/uface-302.jpg',
      },
    ],
  },
  {
    brand: 'essl',
    slug: 'advanced-ai-biometric-devices',
    title: 'Advanced AI biometric devices',
    description:
      'AiFace terminals with advanced face recognition, anti-spoofing and touch screens, with a brochure for each model.',
    devices: [
      {
        name: 'AiFace Mercury',
        type: 'AI face recognition',
        summary:
          'Compact 2.8-inch touch screen face recognition terminal with access control, recognising faces up to 2 m away at wide angles.',
        specs: [
          '800 faces and 800 users',
          '1,50,000 transactions',
          'Face recognition in 1 second or less',
          'TCP/IP and Wi-Fi, works with eTimeTracklite',
        ],
        brochure: '/brochures/essl/aiface-mercury.pdf',
        image: '/products/essl/aiface-mercury.jpg',
      },
      {
        name: 'AiFace Pluto',
        type: 'AI face recognition',
        summary:
          'Hybrid terminal with a 4-inch touch screen, visible light face recognition, a binocular camera and card module options.',
        specs: [
          '1,000 faces and 1,000 cards',
          '1,50,000 transactions',
          'Recognises faces up to 2 m away, in 1 second or less',
          'TCP/IP, Wi-Fi, Wiegand and RS485',
        ],
        brochure: '/brochures/essl/aiface-pluto.pdf',
        image: '/products/essl/aiface-pluto.jpg',
      },
      {
        name: 'AiFace Magnum Lite',
        type: 'AI face recognition',
        summary:
          'Compact 2.4-inch touch screen terminal with face recognition, RFID card and password verification.',
        specs: [
          '1,500 faces and 10,000 cards',
          '2,00,000 logs',
          'Face recognition from 0.3 m to 1.2 m',
          'TCP/IP and optional Wi-Fi, works with eTimeTracklite',
        ],
        brochure: '/brochures/essl/aiface-magnum-lite.pdf',
        image: '/products/essl/aiface-magnum-lite.jpg',
      },
      {
        name: 'AiFace Magnum',
        type: 'AI face + fingerprint',
        summary:
          'IP65 dust and water resistant terminal with face, fingerprint and RFID, a 2.4-inch touch screen and an on-board web server for setup.',
        specs: [
          '1,500 faces, 5,000 fingerprints and 10,000 cards',
          '2,00,000 transactions',
          'IP65 rating, works from -5°C to 45°C',
          'Face recognition from 0.5 m to 2 m',
        ],
        brochure: '/brochures/essl/aiface-magnum.pdf',
        image: '/products/essl/aiface-magnum.jpg',
      },
      {
        name: 'AiFace Orcus',
        type: 'AI face + fingerprint',
        summary:
          'Terminal with a 2.4-inch screen and face, fingerprint, card and password verification.',
        specs: [
          '1,500 faces, 3,000 fingerprints and 3,000 cards',
          '1,50,000 transactions',
          'Face verification in under 0.35 seconds, from 30 cm to 200 cm',
          'TCP/IP, Wi-Fi and USB',
        ],
        brochure: '/brochures/essl/aiface-orcus.pdf',
        image: '/products/essl/aiface-orcus.jpg',
      },
      {
        name: 'AiFace Eris',
        type: 'AI face + fingerprint',
        summary:
          '4-inch touch screen terminal with face, fingerprint, card and password verification and a 2MP binocular camera.',
        specs: [
          '3,000 faces, 3,000 fingerprints and 3,000 cards',
          '2,00,000 transactions',
          'Face verification in under 0.35 seconds',
          'TCP/IP, Wi-Fi, Wiegand and RS485',
        ],
        brochure: '/brochures/essl/aiface-eris.pdf',
        image: '/products/essl/aiface-eris.jpg',
      },
      {
        name: 'AiFace Mars',
        type: 'AI face recognition',
        summary:
          '5-inch touch screen face recognition terminal with an HID card reader and protection against photo, video and 3D mask attacks.',
        specs: [
          '3,000 faces and 3,000 HID cards',
          '1,50,000 transactions',
          'Recognition in 1 second or less',
          'TCP/IP, Wiegand, RS485 and optional Wi-Fi',
        ],
        brochure: '/brochures/essl/aiface-mars.pdf',
        image: '/products/essl/aiface-mars.jpg',
      },
      {
        name: 'AiFace Arion',
        type: 'AI face + fingerprint',
        summary:
          '5-inch screen terminal with face, fingerprint, card and password verification, QR code reading and a 2MP low light camera.',
        specs: [
          '6,000 faces, 6,000 fingerprints and 10,000 cards',
          '2,00,000 transactions',
          'Fingerprint in under 0.3 seconds, face in under 1 second',
          'TCP/IP, Wi-Fi, Wiegand and RS485',
        ],
        brochure: '/brochures/essl/aiface-arion.pdf',
        image: '/products/essl/aiface-arion.jpg',
      },
      {
        name: 'AiFace Jupiter',
        type: 'AI face + fingerprint',
        summary:
          'Face recognition terminal with a 5-inch touch screen, fingerprint and card reader, and protection against photo, video and 3D mask attacks.',
        specs: [
          '6,000 faces (10,000 optional) and 6,000 fingerprints',
          '10,000 cards and 2,00,000 transactions',
          'Face recognition in 1 second or less',
          'TCP/IP, Wiegand and RS485, optional Wi-Fi',
        ],
        brochure: '/brochures/essl/aiface-jupiter.pdf',
        image: '/products/essl/aiface-jupiter.jpg',
      },
      {
        name: 'AiFace Earth',
        type: 'AI face recognition',
        summary:
          '7-inch touch screen face recognition terminal with protection against photo, video and 3D mask attacks.',
        specs: [
          '30,000 faces and 3,00,000 transactions',
          'Recognition up to 2 m away, in 1 second or less',
          'TCP/IP, USB, Wiegand and RS485',
          'Works with eTimeTracklite',
        ],
        brochure: '/brochures/essl/aiface-earth.pdf',
        image: '/products/essl/aiface-earth.jpg',
      },
    ],
  },
]
