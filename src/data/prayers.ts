export type Language = 'en' | 'es';

export interface LocalizedText {
  en: string;
  es: string;
}

export interface PrayerText {
  title: LocalizedText;
  body: LocalizedText;
}

export interface Mystery {
  id: string;
  title: LocalizedText;
  meditation: LocalizedText;
  fruit: LocalizedText;
}

export type MysterySetId = 'joyful' | 'sorrowful' | 'glorious' | 'luminous';

export interface MysterySet {
  id: MysterySetId;
  name: LocalizedText;
  days: number[]; // 0 = Sunday ... 6 = Saturday
  mysteries: Mystery[];
}

export const signOfTheCross: PrayerText = {
  title: {
    en: 'Sign of the Cross',
    es: 'Señal de la Cruz',
  },
  body: {
    en: 'In the name of the Father, and of the Son, and of the Holy Spirit. Amen.',
    es: 'En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén.',
  },
};

export const apostlesCreed: PrayerText = {
  title: {
    en: "Apostles' Creed",
    es: 'Credo de los Apóstoles',
  },
  body: {
    en: `I believe in God, the Father Almighty, Creator of heaven and earth; and in Jesus Christ, His only Son, our Lord; who was conceived by the Holy Spirit, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died, and was buried; He descended into hell; on the third day He rose again from the dead; He ascended into heaven, and is seated at the right hand of God the Father Almighty; from there He will come to judge the living and the dead. I believe in the Holy Spirit, the holy Catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting. Amen.`,
    es: `Creo en Dios Padre todopoderoso, Creador del cielo y de la tierra; y en Jesucristo, su único Hijo, nuestro Señor; que fue concebido por obra del Espíritu Santo, nació de la Virgen María, padeció bajo el poder de Poncio Pilato, fue crucificado, muerto y sepultado; descendió a los infiernos; al tercer día resucitó de entre los muertos; ascendió a los cielos, y está sentado a la derecha de Dios Padre todopoderoso; desde allí ha de venir a juzgar a vivos y muertos. Creo en el Espíritu Santo, la Santa Iglesia Católica, la comunión de los santos, el perdón de los pecados, la resurrección de la carne y la vida eterna. Amén.`,
  },
};

export const ourFather: PrayerText = {
  title: {
    en: 'Our Father',
    es: 'Padre Nuestro',
  },
  body: {
    en: `Our Father, who art in heaven, hallowed be thy name; thy kingdom come; thy will be done on earth as it is in heaven. Give us this day our daily bread; and forgive us our trespasses, as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen.`,
    es: `Padre nuestro, que estás en el cielo, santificado sea tu Nombre; venga a nosotros tu Reino; hágase tu voluntad en la tierra como en el cielo. Danos hoy nuestro pan de cada día; perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden; no nos dejes caer en la tentación, y líbranos del mal. Amén.`,
  },
};

export const hailMary: PrayerText = {
  title: {
    en: 'Hail Mary',
    es: 'Ave María',
  },
  body: {
    en: `Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.`,
    es: `Dios te salve, María, llena eres de gracia; el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.`,
  },
};

// The three opening Hail Marys, prayed on the three beads before the first
// decade, traditionally for an increase of Faith, Hope, and Charity.
export const hailMaryFaith: PrayerText = {
  title: {
    en: 'Hail Mary — Faith (1 of 3)',
    es: 'Ave María — Fe (1 de 3)',
  },
  body: {
    en: `Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.`,
    es: `Dios te salve, María, llena eres de gracia; el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.`,
  },
};

export const hailMaryHope: PrayerText = {
  title: {
    en: 'Hail Mary — Hope (2 of 3)',
    es: 'Ave María — Esperanza (2 de 3)',
  },
  body: {
    en: `Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.`,
    es: `Dios te salve, María, llena eres de gracia; el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.`,
  },
};

export const hailMaryCharity: PrayerText = {
  title: {
    en: 'Hail Mary — Charity (3 of 3)',
    es: 'Ave María — Caridad (3 de 3)',
  },
  body: {
    en: `Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.`,
    es: `Dios te salve, María, llena eres de gracia; el Señor es contigo. Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.`,
  },
};

export const gloryBe: PrayerText = {
  title: {
    en: 'Glory Be',
    es: 'Gloria',
  },
  body: {
    en: `Glory be to the Father, and to the Son, and to the Holy Spirit. As it was in the beginning, is now, and ever shall be, world without end. Amen.`,
    es: `Gloria al Padre, y al Hijo, y al Espíritu Santo. Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén.`,
  },
};

export const fatimaPrayer: PrayerText = {
  title: {
    en: 'Fatima Prayer',
    es: 'Oración de Fátima',
  },
  body: {
    en: `O my Jesus, forgive us our sins, save us from the fire of hell, and lead all souls to heaven, especially those most in need of thy mercy. Amen.`,
    es: `Oh mi Jesús, perdónanos nuestros pecados, líbranos del fuego del infierno, y lleva al cielo a todas las almas, especialmente a las más necesitadas de tu misericordia. Amén.`,
  },
};

export const hailHolyQueen: PrayerText = {
  title: {
    en: 'Hail Holy Queen',
    es: 'Salve Regina',
  },
  body: {
    en: `Hail, holy Queen, Mother of mercy, our life, our sweetness, and our hope. To thee do we cry, poor banished children of Eve. To thee do we send up our sighs, mourning and weeping in this valley of tears. Turn then, most gracious advocate, thine eyes of mercy toward us; and after this our exile, show unto us the blessed fruit of thy womb, Jesus. O clement, O loving, O sweet Virgin Mary.`,
    es: `Dios te salve, Santa María, Madre de misericordia, vida, dulzura y esperanza nuestra. Dios te salve. A ti clamamos los desterrados hijos de Eva; a ti suspiramos, gimiendo y llorando en este valle de lágrimas. Ea, pues, Señora, abogada nuestra, vuelve a nosotros esos tus ojos misericordiosos; y después de este destierro muéstranos a Jesús, fruto bendito de tu vientre. ¡Oh clementísima! ¡Oh piadosa! ¡Oh dulce Virgen María!`,
  },
};

export const closingPrayer: PrayerText = {
  title: {
    en: 'Closing Prayer',
    es: 'Oración Final',
  },
  body: {
    en: `Let us pray: O God, whose only-begotten Son, by his life, death, and resurrection, has purchased for us the rewards of eternal salvation; grant, we beseech thee, that meditating upon these mysteries of the most holy Rosary of the Blessed Virgin Mary, we may imitate what they contain and obtain what they promise, through the same Christ our Lord. Amen.`,
    es: `Oremos: Oh Dios, cuyo Unigénito Hijo, por su vida, su muerte y su resurrección, nos ha merecido las recompensas de la salvación eterna; concédenos, te rogamos, que meditando estos misterios del santísimo Rosario de la Bienaventurada Virgen María, imitemos lo que contienen y logremos lo que prometen, por el mismo Cristo nuestro Señor. Amén.`,
  },
};

export const prayers = {
  signOfTheCross,
  apostlesCreed,
  ourFather,
  hailMary,
  gloryBe,
  fatimaPrayer,
  hailHolyQueen,
  closingPrayer,
};

export const mysterySets: MysterySet[] = [
  {
    id: 'joyful',
    name: {
      en: 'The Joyful Mysteries',
      es: 'Los Misterios Gozosos',
    },
    days: [1, 6],
    mysteries: [
      {
        id: 'joyful-1',
        title: {
          en: 'The Annunciation',
          es: 'La Anunciación',
        },
        meditation: {
          en: 'The Angel Gabriel announces to the Virgin Mary that she will be the Mother of God.',
          es: 'El Ángel Gabriel anuncia a la Virgen María que será la Madre de Dios.',
        },
        fruit: {
          en: 'Fruit: Deep humility and grace to say yes to God.',
          es: 'Fruto: Profunda humildad y gracia para decir sí a Dios.',
        },
      },
      {
        id: 'joyful-2',
        title: {
          en: 'The Visitation',
          es: 'La Visitación',
        },
        meditation: {
          en: 'Mary visits her cousin Elizabeth, carrying Jesus in her womb.',
          es: 'María visita a su prima Isabel, llevando a Jesús en su vientre.',
        },
        fruit: {
          en: 'Fruit: Love and service to neighbor.',
          es: 'Fruto: Amor y servicio al prójimo.',
        },
      },
      {
        id: 'joyful-3',
        title: {
          en: 'The Nativity of our Lord',
          es: 'El Nacimiento del Señor',
        },
        meditation: {
          en: 'Jesus is born in a humble stable in Bethlehem.',
          es: 'Jesús nace en un humilde establo en Belén.',
        },
        fruit: {
          en: 'Fruit: Detachment from worldly wealth and poverty of spirit.',
          es: 'Fruto: Desapego de las riquezas mundanas y pobreza de espíritu.',
        },
      },
      {
        id: 'joyful-4',
        title: {
          en: 'The Presentation in the Temple',
          es: 'La Presentación en el Templo',
        },
        meditation: {
          en: 'Mary and Joseph present Jesus in the Temple in Jerusalem.',
          es: 'María y José presentan a Jesús en el Templo de Jerusalén.',
        },
        fruit: {
          en: 'Fruit: Obedience to God and purity of heart.',
          es: 'Fruto: Obediencia a Dios y pureza de corazón.',
        },
      },
      {
        id: 'joyful-5',
        title: {
          en: 'The Finding of the Lord in the Temple',
          es: 'El Niño Perdido y Hallado en el Templo',
        },
        meditation: {
          en: 'After three days, Mary and Joseph find Jesus in the Temple, hearing and answering the teachers.',
          es: 'Después de tres días, María y José encuentran a Jesús en el Templo, escuchando y respondiendo a los maestros.',
        },
        fruit: {
          en: 'Fruit: Seeking God in all things and finding Him in prayer.',
          es: 'Fruto: Buscar a Dios en todas las cosas y encontrarlo en la oración.',
        },
      },
    ],
  },
  {
    id: 'sorrowful',
    name: {
      en: 'The Sorrowful Mysteries',
      es: 'Los Misterios Dolorosos',
    },
    days: [2, 5],
    mysteries: [
      {
        id: 'sorrowful-1',
        title: {
          en: 'The Agony in the Garden',
          es: 'La Agonía en el Huerto',
        },
        meditation: {
          en: 'Jesus prays in the Garden of Gethsemane, sweating drops of blood.',
          es: 'Jesús reza en el Huerto de Getsemaní, sudando gotas de sangre.',
        },
        fruit: {
          en: 'Fruit: Sorrow for sin and contrition of heart.',
          es: 'Fruto: Dolor por los pecados y contrición de corazón.',
        },
      },
      {
        id: 'sorrowful-2',
        title: {
          en: 'The Scourging at the Pillar',
          es: 'La Flagelación en la Columna',
        },
        meditation: {
          en: 'Jesus is cruelly scourged, tied to a pillar.',
          es: 'Jesús es cruelmente flagelado, atado a una columna.',
        },
        fruit: {
          en: 'Fruit: Purity and mortification of the senses.',
          es: 'Fruto: Pureza y mortificación de los sentidos.',
        },
      },
      {
        id: 'sorrowful-3',
        title: {
          en: 'The Crowning with Thorns',
          es: 'La Coronación de Espinas',
        },
        meditation: {
          en: 'Soldiers crown Jesus with thorns and mock Him as King of the Jews.',
          es: 'Los soldados coronan a Jesús con espinas y se burlan de Él como Rey de los Judíos.',
        },
        fruit: {
          en: 'Fruit: Patience in mockery and pride.',
          es: 'Fruto: Paciencia en las burlas y el orgullo.',
        },
      },
      {
        id: 'sorrowful-4',
        title: {
          en: "Jesus Carries His Cross",
          es: 'Jesús con la Cruz a Cuestas',
        },
        meditation: {
          en: 'Jesus carries the heavy cross to Calvary, falling three times.',
          es: 'Jesús carga la pesada cruz hasta el Calvario, cayendo tres veces.',
        },
        fruit: {
          en: 'Fruit: Bearing daily crosses with patience.',
          es: 'Fruto: Llevar las cruces diarias con paciencia.',
        },
      },
      {
        id: 'sorrowful-5',
        title: {
          en: 'The Crucifixion and Death of our Lord',
          es: 'La Crucifixión y Muerte del Señor',
        },
        meditation: {
          en: 'Jesus is crucified between two thieves and dies for our sins.',
          es: 'Jesús es crucificado entre dos ladrones y muere por nuestros pecados.',
        },
        fruit: {
          en: 'Fruit: Final perseverance and devotion to the Passion.',
          es: 'Fruto: Perseverancia final y devoción a la Pasión.',
        },
      },
    ],
  },
  {
    id: 'glorious',
    name: {
      en: 'The Glorious Mysteries',
      es: 'Los Misterios Gloriosos',
    },
    days: [0, 3],
    mysteries: [
      {
        id: 'glorious-1',
        title: {
          en: 'The Resurrection of our Lord',
          es: 'La Resurrección del Señor',
        },
        meditation: {
          en: 'Jesus rises from the dead on the third day, conquering sin and death.',
          es: 'Jesús resucita de entre los muertos al tercer día, venciendo al pecado y a la muerte.',
        },
        fruit: {
          en: 'Fruit: Living faith and hope in eternal life.',
          es: 'Fruto: Fe viva y esperanza en la vida eterna.',
        },
      },
      {
        id: 'glorious-2',
        title: {
          en: 'The Ascension of our Lord',
          es: 'La Ascensión del Señor',
        },
        meditation: {
          en: 'Jesus ascends into heaven in the presence of His apostles.',
          es: 'Jesús asciende al cielo en presencia de sus apóstoles.',
        },
        fruit: {
          en: 'Fruit: Desire for heavenly things.',
          es: 'Fruto: Deseo de las cosas del cielo.',
        },
      },
      {
        id: 'glorious-3',
        title: {
          en: 'The Coming of the Holy Spirit',
          es: 'La Venida del Espíritu Santo',
        },
        meditation: {
          en: 'The Holy Spirit descends upon the apostles in the Upper Room.',
          es: 'El Espíritu Santo desciende sobre los apóstoles en el Aposento Alto.',
        },
        fruit: {
          en: 'Fruit: The gift of wisdom and courage to profess the faith.',
          es: 'Fruto: El don de sabiduría y valor para profesar la fe.',
        },
      },
      {
        id: 'glorious-4',
        title: {
          en: 'The Assumption of the Blessed Virgin Mary',
          es: 'La Asunción de la Bienaventurada Virgen María',
        },
        meditation: {
          en: 'Mary is assumed body and soul into heavenly glory.',
          es: 'María es asumida en gloria al cielo en cuerpo y alma.',
        },
        fruit: {
          en: 'Fruit: Grace for a holy death and devotion to Mary.',
          es: 'Fruto: Gracia para una muerte santa y devoción a María.',
        },
      },
      {
        id: 'glorious-5',
        title: {
          en: 'The Coronation of the Blessed Virgin Mary',
          es: 'La Coronación de la Bienaventurada Virgen María',
        },
        meditation: {
          en: 'Mary is crowned Queen of heaven and earth.',
          es: 'María es coronada Reina del cielo y de la tierra.',
        },
        fruit: {
          en: 'Fruit: Final perseverance and trust in Mary\'s intercession.',
          es: 'Fruto: Perseverancia final y confianza en la intercesión de María.',
        },
      },
    ],
  },
  {
    id: 'luminous',
    name: {
      en: 'The Luminous Mysteries',
      es: 'Los Misterios Luminosos',
    },
    days: [4],
    mysteries: [
      {
        id: 'luminous-1',
        title: {
          en: 'The Baptism of our Lord in the Jordan',
          es: 'El Bautismo del Señor en el Jordán',
        },
        meditation: {
          en: 'Jesus is baptized by John in the Jordan; the Father declares Him His beloved Son.',
          es: 'Jesús es bautizado por Juan en el Jordán; el Padre lo declara su Hijo amado.',
        },
        fruit: {
          en: 'Fruit: Openness to our own baptism and living as children of light.',
          es: 'Fruto: Apertura a nuestro propio bautismo y vivir como hijos de la luz.',
        },
      },
      {
        id: 'luminous-2',
        title: {
          en: 'The Wedding at Cana',
          es: 'Las Bodas de Caná',
        },
        meditation: {
          en: 'At Mary\'s request, Jesus performs His first miracle, turning water into wine.',
          es: 'A petición de María, Jesús realiza su primer milagro, convirtiendo el agua en vino.',
        },
        fruit: {
          en: 'Fruit: Honor and trust in Mary, and hearing the word of Jesus.',
          es: 'Fruto: Honra y confianza en María, y escuchar la palabra de Jesús.',
        },
      },
      {
        id: 'luminous-3',
        title: {
          en: 'The Proclamation of the Kingdom of God',
          es: 'El Anuncio del Reino de Dios',
        },
        meditation: {
          en: 'Jesus proclaims the Kingdom of God and calls all to conversion.',
          es: 'Jesús proclama el Reino de Dios y llama a todos a la conversión.',
        },
        fruit: {
          en: 'Fruit: Conversion of heart and repentance from sin.',
          es: 'Fruto: Conversión del corazón y arrepentimiento de los pecados.',
        },
      },
      {
        id: 'luminous-4',
        title: {
          en: 'The Transfiguration of our Lord',
          es: 'La Transfiguración del Señor',
        },
        meditation: {
          en: 'Jesus is transfigured on Mount Tabor, His face shining like the sun.',
          es: 'Jesús se transfigura en el Monte Tabor, su rostro resplandece como el sol.',
        },
        fruit: {
          en: 'Fruit: Desire for heaven and the transfiguration of our bodies.',
          es: 'Fruto: Deseo del cielo y la transfiguración de nuestros cuerpos.',
        },
      },
      {
        id: 'luminous-5',
        title: {
          en: 'The Institution of the Eucharist',
          es: 'La Institución de la Eucaristía',
        },
        meditation: {
          en: 'At the Last Supper, Jesus gives Himself as food under the signs of bread and wine.',
          es: 'En la Última Cena, Jesús se da como alimento bajo las especies del pan y del vino.',
        },
        fruit: {
          en: 'Fruit: Eucharistic adoration and love for Holy Communion.',
          es: 'Fruto: Adoración eucarística y amor por la Sagrada Comunión.',
        },
      },
    ],
  },
];

export function getMysterySetForDay(day: number): MysterySet {
  const set = mysterySets.find((s) => s.days.includes(day));
  return set ?? mysterySets[0];
}

export function getMysterySetById(id: MysterySetId): MysterySet {
  const set = mysterySets.find((s) => s.id === id);
  return set ?? mysterySets[0];
}
