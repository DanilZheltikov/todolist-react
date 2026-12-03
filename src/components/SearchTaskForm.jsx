import Field from "./Field"

const SearchTaskForm = (props) => {
  const {
    serchQuery,
    setSearchQuery
  } = props
  return (
    <form className="todo__form" onSubmit={(event) => event.preventDefault()}>
      <Field
        className="todo__field"
        label="Search Task"
        id="search-task"
        type="search"
        value={serchQuery}
        onInput={(event) => setSearchQuery(event.target.value)}
      />
    </form>
  )
}

export default SearchTaskForm