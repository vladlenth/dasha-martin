export const sections = {
  shows: 'Шоу и события',
  film: 'Фильмы',
}

export type Section = keyof typeof sections

export interface Project {
  section: Section
  focus: number
  slug: string
  title: string
  category: string
  poster: string
  alt: string
  video?: string
  stream?: { customerCode: string; videoId: string }
  concept: boolean
  brief: string
  idea: string
  result: string
}

export const projects: readonly [Project, ...Project[]] = [
  {
    slug: 'red-thread',
    section: 'shows',
    focus: 56,
    title: 'Red Thread',
    category: 'Show Production',
    poster: './media/red-thread.webp',
    alt: 'Танцовщица в потоке алого шёлка на тёмной сцене',
    concept: true,
    brief: 'Открыть вечер сольным номером, который заполнит большую сцену без смены декораций.',
    idea: 'У танцовщицы есть партнёр — полотно алого шёлка. Воздух поднимает ткань, а боковой свет на несколько секунд превращает складки в гребень волны.',
    result:
      'В финале шёлк опускается к ногам танцовщицы. В зале загорается тонкая красная линия и ведёт взгляд зрителей к следующей сцене.',
  },
  {
    slug: 'forma',
    section: 'film',
    focus: 59,
    title: 'Forma Noir',
    category: 'Fashion Film',
    poster: './media/forma.webp',
    alt: 'Чёрно-белый кадр с крупным планом скульптурного каффа',
    concept: true,
    brief: 'Представить коллекцию украшений в коротком фильме для показа на премьере и в витринах.',
    idea: 'Снять портреты в чёрно-белой гамме. Каждое украшение появляется в кадре только в тот момент, когда модель поворачивается навстречу свету.',
    result:
      'Последний блик совпадает с первым кадром. Фильм можно показывать по кругу, а отдельные портреты использовать для афиш.',
  },
  {
    slug: 'after-dark',
    section: 'shows',
    focus: 56,
    title: 'After Dark',
    category: 'Private Event',
    poster: './media/after-dark.webp',
    alt: 'Длинный стол при свечах под светлыми драпировками старинного палаццо',
    concept: true,
    brief: 'Собрать гостей за одним столом и вплести в частный ужин камерный спектакль.',
    idea: 'Свет перемещается вдоль стола от свечи к свече. Музыканты за полупрозрачными портьерами подхватывают мелодию друг у друга.',
    result:
      'К десерту портьеры поднимаются. Все музыканты впервые играют вместе, и зал становится сценой для финала.',
  },
  {
    slug: 'frequency',
    section: 'shows',
    focus: 54,
    title: 'Blue Frequency',
    category: 'Brand Experience',
    poster: './media/frequency.webp',
    alt: 'Фигуры артистов на зеркальной сцене под волной синих лучей',
    concept: true,
    brief:
      'Придумать открытие презентации бренда, в котором масштаб площадки работает на идею связи между людьми.',
    idea: 'Каждому артисту соответствует луч. Движение руки запускает световой импульс, который сосед подхватывает и передаёт дальше.',
    result:
      'Отдельные линии сходятся в одну световую волну. Она проходит над зрителями и открывает центральный экран.',
  },
  {
    slug: 'golden-hour',
    section: 'film',
    focus: 52,
    title: 'Golden Hour',
    category: 'Dance Film',
    poster: './media/golden-hour.webp',
    alt: 'Танцоры на отражающем полу под золотой волной света',
    concept: true,
    brief: 'Рассказать о коротком мгновении перед закатом языком танца.',
    idea: 'Волна света проходит через площадку. Один за другим танцоры подхватывают её движение, а камера следует за ними.',
    result: 'В последнем общем плане группа замирает. По зеркальному полу ещё бежит золотая рябь.',
  },
]
