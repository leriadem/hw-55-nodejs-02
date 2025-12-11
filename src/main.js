import { writeFile, readFile, unlink } from 'fs/promises'

// 1
async function writeFileAsync(filename, content) {
  try {
    await writeFile(filename, content)
    console.log('Файл успішно записано')
  } catch (error) {
    console.error('Помилка при записі файлу:', error)
    return error
  }
}

// ! Приклад використання:
// writeFileAsync('example.txt', 'Привіт, це тестовий файл!')

// 2
async function readFileAsync(filename) {
  try {
    const content = await readFile(filename, 'utf8')
    console.log('Файл успішно прочитано:', content)
    return content
  } catch (error) {
    if (error.code === 'ENOENT') {
      console.error('Файл не існує:', filename)
    } else {
      console.error('Помилка при читанні файлу:', error)
    }
    return null
  }
}

// ! Приклад використання:
// readFileAsync('example.txt')
//   .then((content) => {
//     console.log('Прочитаний вміст:', content)
//   })
//   .catch((error) => {
//     console.error('Помилка:', error)
//   })

// 3
async function deleteFileAsync(filename) {
  try {
    await unlink(filename)
    console.log('Файл успішно видалено')
  } catch (error) {
    if (error.code === 'ENOENT') {
      console.error('Файл не існує:', filename)
    } else {
      console.error('Помилка при видаленні файлу:', error)
    }
  }
}

// ! Приклад використання:
// writeFileAsync('example.txt', 'Привіт, це тестовий файл!').then(() => {
//   deleteFileAsync('example.txt')
// })

export { writeFileAsync, readFileAsync, deleteFileAsync }
