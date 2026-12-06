/*********************************************************
 * Fixture data of `OrigamDataTable.story.vue` (#1727 L5)
 *
 * @description
 * The same literals the Histoire story declared in its `<script setup>`, so a
 * migrated spec measures the same table. Plain JSON: a scene carries it as props.
 ********************************************************/
export const HEADERS = [
    { title: 'ID', key: 'id' },
    { title: 'First name', key: 'firstName' },
    { title: 'Last name', key: 'lastName' },
    { title: 'Age', key: 'age' }
]

export const SORTABLE_HEADERS = HEADERS.map(header => ({ ...header, sortable: true }))

export const SKELETON_HEADERS = [
    { title: 'Name', key: 'name' },
    { title: 'Email', key: 'email' },
    { title: 'Status', key: 'status' },
    { title: 'Amount', key: 'amount', align: 'end' }
]

export const ITEMS = [
    { id: 1, firstName: 'Alice', lastName: 'Dupont', age: 30 },
    { id: 2, firstName: 'Bob', lastName: 'Martin', age: 25 },
    { id: 3, firstName: 'Claire', lastName: 'Bernard', age: 35 },
    { id: 4, firstName: 'David', lastName: 'Leroy', age: 28 },
    { id: 5, firstName: 'Eve', lastName: 'Moreau', age: 22 }
]

export const GROUPED_HEADERS = [
    { title: 'First name', key: 'firstName' },
    { title: 'Team', key: 'team' },
    { title: 'Role', key: 'role' },
    { title: 'Age', key: 'age' }
]

export const GROUPED_ITEMS = [
    { id: 1, firstName: 'Alice', team: 'Design', role: 'Lead', age: 30 },
    { id: 2, firstName: 'Bob', team: 'Design', role: 'Member', age: 25 },
    { id: 3, firstName: 'Claire', team: 'Backend', role: 'Lead', age: 35 },
    { id: 4, firstName: 'David', team: 'Backend', role: 'Member', age: 28 },
    { id: 5, firstName: 'Eve', team: 'Ops', role: 'Member', age: 22 }
]

export const MANY_ITEMS = Array.from({ length: 25 }, (_, i) => ({
    id: i + 1,
    firstName: `First${i + 1}`,
    lastName: `Last${i + 1}`,
    age: 20 + (i % 30)
}))
