const wardrobeForm = document.getElementById('wardrobeForm');
const clothesNameControl = document.getElementById('clothesName');
const clothesPriceControl = document.getElementById('clothesPrice');
const clothesSizeControl = document.getElementById('clothesSize');
const clothesColorControl = document.getElementById('clothesColor');
const clothesTypeControl = document.getElementById('clothesType');
const clothesImgControl = document.getElementById('clothesImg');
const isFavoriteControl = document.getElementById('isFavorite');
const wardrobeContainer = document.getElementById('wardrobeContainer');
const searchClothesControl = document.getElementById('searchClothes');
const totalClothes = document.getElementById('totalClothes');
const totalFavorite = document.getElementById('totalFavorite');
const totalValue = document.getElementById('totalValue');
const submitBtn = document.getElementById('submitBtn');
const updatebtn = document.getElementById('updateBtn')


let wardrobeArr = [
    {
        clothesId: crypto.randomUUID(),
        clothesName: "Pink Top",
        clothesPrice: 799,
        clothesSize: "M",
        clothesColor: "Pink",
        clothesType: "Topwear",
        clothesImg: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=300",
        isFavorite: true
    },
    {
        clothesId: crypto.randomUUID(),
        clothesName: "Blue Jeans",
        clothesPrice: 1299,
        clothesSize: "L",
        clothesColor: "Blue",
        clothesType: "Bottomwear",
        clothesImg: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=300",
        isFavorite: false
    },
    {
        clothesId: crypto.randomUUID(),
        clothesName: "Floral Kurti",
        clothesPrice: 999,
        clothesSize: "M",
        clothesColor: "Yellow",
        clothesType: "Ethnic Wear",
        clothesImg: "https://images.unsplash.com/photo-1583391733956-6c78276477e3?w=300",
        isFavorite: true
    }
];

// local storage
if(localStorage.getItem('wardrobeArr')){
    wardrobeArr = JSON.parse(localStorage.getItem('wardrobeArr'))

}else{
    localStorage.setItem('wardrobeArr',JSON.stringify(wardrobeArr))
}








// Read
function onRead(arr) {
    let result = ''

    arr.forEach((ele) => {
        result += `
        <div class="col-md-4">
        <div class="clothes-card">

        <img src="${ele.clothesImg}" alt="${ele.clothesName}">

        <div class="clothes-info">
        <h5>${ele.clothesName}
        ${ele.isFavorite ? '<i class="fa-solid fa-heart favorite-icon"></i>' : ''}</h5>

        <p>Size:${ele.clothesSize}</p>
        <p>Color:${ele.clothesColor}</p>
        <p>type:${ele.clothesType}</p>
        <div class="clothes-price">₹${ele.clothesPrice}</div>

        <div class="mt-3">
        <button class="edit-btn" data-id="${ele.clothesId}" onclick="onEdit(this)">
                                <i class="fa-solid fa-pen"></i> Edit
                            </button>

                            <button class="delete-btn" data-id="${ele.clothesId}" onclick="onRemove(this)">
                                <i class="fa-solid fa-trash"></i> Delete
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        `;
    });


    wardrobeContainer.innerHTML = result;
}
onRead(wardrobeArr)

// create
function onAdd(ele){
    ele.preventDefault()
    let obj = {
      clothesName:clothesNameControl.value,
      clothesPrice:clothesPriceControl.value,
      clothesSize:clothesSizeControl.value,
      clothesColor:clothesColorControl.value,
      clothesType:clothesTypeControl.value,
      clothesImg:clothesImgControl.value,
      isFavorite:isFavoriteControl.checked,
      clothesId:crypto.randomUUID(),

    };
    console.log(obj)
    wardrobeArr.push(obj)
    wardrobeForm.reset()
    localStorage.setItem('wardrobeArr',JSON.stringify(wardrobeArr))

    onRead(wardrobeArr)
}

wardrobeForm.addEventListener('submit',onAdd)


// Edit
function onEdit(ele){
    let Edit_id=ele.getAttribute('data-id')
    console.log(Edit_id)
    let Edit_Obj=wardrobeArr.find(e=>{
        return e.clothesId == Edit_id
    })
    console.log(Edit_Obj)
    clothesNameControl.value=Edit_Obj.clothesName,
    clothesPriceControl.value=Edit_Obj.clothesPrice,
    clothesSizeControl.value=Edit_Obj.clothesSize,
    clothesColorControl.value=Edit_Obj.clothesColor,
    clothesTypeControl.value=Edit_Obj.clothesType,
    clothesImgControl.value=Edit_Obj.clothesImg,
    isFavoriteControl.checked=Edit_Obj.isFavorite

    submitBtn.classList.add('d-none')
    updatebtn.classList.remove('d-none')
    wardrobeForm.setAttribute('edit-id',Edit_id)

}

// update
function onupdate(){
    let update_Id=wardrobeForm.getAttribute('edit-id')
    console.log(update_Id)

    let update_Obj={
    clothesName:clothesNameControl.value,
    clothesPrice:clothesPriceControl.value,
    clothesSize:clothesSizeControl.value,
    clothesColor:clothesColorControl.value,
    clothesType:clothesTypeControl.value,
    clothesImg:clothesImgControl.value,
    isFavorite:isFavoriteControl.checked,
    clothesId:update_Id

    }

    let Index = wardrobeArr.findIndex(e=>{
        return e.clothesId == update_Id

    })
    wardrobeArr[Index]=update_Obj

    submitBtn.classList.remove('d-none')
    updatebtn.classList.add('d-none')
    wardrobeForm.removeAttribute('edit-id')
    localStorage.setItem('wardrobeArr',JSON.stringify(wardrobeArr))

    onRead(wardrobeArr)
    wardrobeForm.reset()
}
updatebtn.addEventListener('click',onupdate)

//  remove
function onRemove(e){
    let getconfirm = confirm('Are you sure?')
    console.log(getconfirm)

    if(getconfirm){
        let Remove_Id=e.getAttribute('data-id')
        let RemoveIndex= wardrobeArr.findIndex(t=>{
            return t.clothesId == Remove_Id
        })
        wardrobeArr.splice(RemoveIndex,1)
        localStorage.setItem('wardrobeArr',JSON.stringify(wardrobeArr))

        onRead(wardrobeArr)

    }
}
